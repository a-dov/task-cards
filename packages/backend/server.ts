import { faker } from "@faker-js/faker";
import SchemaBuilder from "@pothos/core";
import SimpleObjectsPlugin from "@pothos/plugin-simple-objects";
import { createYoga } from "graphql-yoga";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";

const builder = new SchemaBuilder({
  plugins: [SimpleObjectsPlugin],
});

const TaskStatus = builder.enumType("TaskStatus", {
  values: ["PROCESSING", "COMPLETED"] as const,
});

const FlatLayProductType = builder.enumType("FlatLayProductType", {
  values: ["TOP", "BOTTOM", "DRESS"] as const,
});

const Pose = builder.simpleObject("Pose", {
  fields: (t) => ({
    id: t.id({
      nullable: false,
    }),
    image: t.string({
      nullable: false,
    }),
  }),
});

const FlatLayProduct = builder.simpleObject("FlatLayProduct", {
  fields: (t) => ({
    type: t.field({
      type: FlatLayProductType,
      nullable: false,
    }),
    image: t.string({
      nullable: false,
    }),
  }),
});

const OnModelTaskConfig = builder.simpleObject("OnModelTaskConfig", {
  fields: (t) => ({
    image: t.string({
      nullable: false,
    }),
  }),
});

const FlatLayTaskConfig = builder.simpleObject("FlatLayTaskConfig", {
  fields: (t) => ({
    pose: t.field({
      type: Pose,
      nullable: false,
    }),
    products: t.field({
      type: [FlatLayProduct],
      nullable: false,
    }),
  }),
});

const TaskConfig = builder.unionType("TaskConfig", {
  types: [OnModelTaskConfig, FlatLayTaskConfig] as const,
  resolveType: (value: any) => value.__typename,
});

const Task = builder.simpleObject("Task", {
  fields: (t) => ({
    id: t.id({
      nullable: false,
    }),
    title: t.string({
      nullable: false,
    }),
    status: t.field({
      type: TaskStatus,
      nullable: false,
    }),
    resultImageUrl: t.string({
      nullable: true,
    }),
    eta: t.string(),
    config: t.field({
      type: TaskConfig,
      nullable: false,
      resolve: (task: any) => task.config,
    }),
  }),
});

type MockTask = {
  status: "PROCESSING" | "COMPLETED";
  resultImageUrl: string | null;
  config:
    | { __typename: "OnModelTaskConfig"; image: string }
    | {
        __typename: "FlatLayTaskConfig";
        pose: { id: string; image: string };
        products: Array<{ type: "TOP" | "BOTTOM" | "DRESS"; image: string }>;
      };
};

const loadMockTasks = (): MockTask[] => {
  const mockPath = new URL("../frontend/src/mock-data.json", import.meta.url);
  const json = JSON.parse(readFileSync(mockPath, "utf8")) as { data: { tasks: MockTask[] } };
  return json.data.tasks;
};

const MOCK_TASKS_SOURCE = loadMockTasks();

const MOCK_SPLIT_CONFIGS = MOCK_TASKS_SOURCE.map((t) => t.config)
  .filter((config) => config.__typename === "FlatLayTaskConfig")
  .filter((config) => {
    const productTypes = new Set(config.products.map((p) => p.type));
    return productTypes.has("TOP") && productTypes.has("BOTTOM");
  });

const createSplitFlatLayConfigFromMock = (index: number) => {
  if (!MOCK_SPLIT_CONFIGS.length) {
    throw new Error("No TOP+BOTTOM FlatLayTaskConfig found in mock-data.json");
  }

  const config = MOCK_SPLIT_CONFIGS[index % MOCK_SPLIT_CONFIGS.length];
  const top = config.products.find((p) => p.type === "TOP")!;
  const bottom = config.products.find((p) => p.type === "BOTTOM")!;

  return {
    __typename: "FlatLayTaskConfig",
    pose: {
      id: crypto.randomUUID(),
      image: config.pose.image,
    },
    products: [
      {
        type: "TOP",
        image: top.image,
      },
      {
        type: "BOTTOM",
        image: bottom.image,
      },
    ],
  } as const;
};

const pickMockResultImage = () => {
  const url = MOCK_TASKS_SOURCE.find((t) => typeof t.resultImageUrl === "string")?.resultImageUrl;
  return url ?? faker.image.url();
};

const createTask = (task: {
  title: string;
  status: "PROCESSING" | "COMPLETED";
  eta: string;
  resultImageUrl: string | null;
  config:
    | { __typename: "OnModelTaskConfig"; image: string }
    | {
        __typename: "FlatLayTaskConfig";
        pose: { id: string; image: string };
        products: Array<{ type: "TOP" | "BOTTOM" | "DRESS"; image: string }>;
      };
}) => ({
  id: crypto.randomUUID(),
  ...task,
});

const createDemoTasks = () => {
  const now = Date.now();
  const oneHourFromNow = new Date(now + 60 * 60 * 1000).toISOString();
  const oneHourAgo = new Date(now - 60 * 60 * 1000).toISOString();
  const yesterday = new Date(now - 24 * 60 * 60 * 1000).toISOString();

  const splitA = createSplitFlatLayConfigFromMock(0);
  const splitB = createSplitFlatLayConfigFromMock(1);

  return [
    createTask({
      title: "flat-lay split (due in 1 hour)",
      status: "PROCESSING",
      eta: oneHourFromNow,
      resultImageUrl: null,
      config: splitA,
    }),
    createTask({
      title: "flat-lay split (overdue)",
      status: "PROCESSING",
      eta: oneHourAgo,
      resultImageUrl: null,
      config: splitB,
    }),
    createTask({
      title: "flat-lay split (completed with result)",
      status: "COMPLETED",
      eta: yesterday,
      resultImageUrl: pickMockResultImage(),
      config: splitA,
    }),
    createTask({
      title: "flat-lay split (unsupported)",
      status: "COMPLETED",
      eta: yesterday,
      resultImageUrl: null,
      config: splitB,
    }),
  ];
};

const generateTask = () => {
  const status = faker.helpers.arrayElement(["PROCESSING", "COMPLETED"] as const);
  const config = createSplitFlatLayConfigFromMock(faker.number.int({ min: 0, max: 1000 }));
  const eta =
    status === "PROCESSING"
      ? (faker.helpers.maybe(() => faker.date.soon()) ?? faker.date.recent())
      : faker.date.past();

  return createTask({
    title: faker.lorem.words({ min: 2, max: 8 }),
    status,
    resultImageUrl:
      status === "PROCESSING"
        ? null
        : (faker.helpers.maybe(() => pickMockResultImage(), { probability: 0.8 }) ?? null),
    eta: eta.toISOString(),
    config,
  });
};

const MOCK_TASKS = [...createDemoTasks(), ...Array.from({ length: 6 }, generateTask)];

builder.queryType({
  fields: (t) => ({
    tasks: t.field({
      type: [Task],
      resolve: () => MOCK_TASKS,
    }),
  }),
});

const yoga = createYoga({
  schema: builder.toSchema(),
});

const server = createServer(yoga);

server.listen(3000, () => {
  console.log("Visit http://localhost:3000/graphql");
});
