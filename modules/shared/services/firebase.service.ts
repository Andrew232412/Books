import { RemoteConfigData } from "../types/book.types";
import { mockData } from "../config/mockData";
import Constants from "expo-constants";

const isExpoGo = Constants.executionEnvironment === "storeClient";

const getRemoteConfig = async () => {
  // Firebase Remote Config is only available in native builds, not in Expo Go
  if (isExpoGo) {
    return null;
  }

  try {
    const remoteConfigModule = await import(
      "@react-native-firebase/remote-config"
    );
    return remoteConfigModule.default;
  } catch {
    return null;
  }
};

class FirebaseService {
  private static instance: FirebaseService;
  private configData: RemoteConfigData | null = null;

  private constructor() {}

  static getInstance(): FirebaseService {
    if (!FirebaseService.instance) {
      FirebaseService.instance = new FirebaseService();
    }
    return FirebaseService.instance;
  }

  async initializeRemoteConfig(): Promise<void> {
    if (this.configData) {
      return;
    }

    const RemoteConfig = await getRemoteConfig();
    if (RemoteConfig) {
      try {
        const remoteConfig = RemoteConfig();
        await remoteConfig.setConfigSettings({
          minimumFetchIntervalMillis: 3600000,
        });

        await remoteConfig.setDefaults({
          json_data: JSON.stringify(mockData),
        });

        await remoteConfig.fetchAndActivate();
        const jsonDataString = remoteConfig.getValue("json_data").asString();

        if (jsonDataString) {
          const parsedData = JSON.parse(jsonDataString);
          this.configData = parsedData;
          console.log("Firebase Remote Config loaded successfully");
          return;
        }
      } catch (error) {
        console.warn(
          "Failed to load Firebase Remote Config, using mock data:",
          error
        );
      }
    }

    this.configData = mockData;
    console.log("Mock data loaded as fallback");
  }

  getConfigData(): RemoteConfigData | null {
    return this.configData;
  }

  getBookById(id: number) {
    return this.configData?.books.find((book) => book.id === id);
  }

  getBooksByIds(ids: number[]) {
    return this.configData?.books.filter((book) => ids.includes(book.id)) || [];
  }
}

export default FirebaseService.getInstance();
