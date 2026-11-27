import mongoose from "mongoose";
import config from "../src/config/index.js";

export async function connectTestDb() {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(config.mongoUri);
  }
}

export async function cleanTestData() {
  if (mongoose.connection.readyState === 1) {
    await mongoose.connection
      .collection("users")
      .deleteMany({ email: /@shipnow-e2e-test\.com$/i });
  }
}

before(async () => {
  await connectTestDb();
  await cleanTestData();
});

afterEach(async () => {
  await cleanTestData();
});

after(async () => {
  await cleanTestData();
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
});