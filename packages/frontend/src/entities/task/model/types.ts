export type TaskStatus = "PROCESSING" | "COMPLETED";

export type FlatLayProductType = "TOP" | "BOTTOM" | "DRESS";

export type FlatLayProduct = {
  type: FlatLayProductType;
  image: string;
};

export type OnModelTaskConfig = {
  __typename: "OnModelTaskConfig";
  image: string;
};

export type FlatLayTaskConfig = {
  __typename: "FlatLayTaskConfig";
  pose: {
    id: string;
    image: string;
  };
  products: FlatLayProduct[];
};

export type TaskConfig = OnModelTaskConfig | FlatLayTaskConfig;

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  resultImageUrl: string | null;
  eta?: string | null;
  config: TaskConfig;
}
