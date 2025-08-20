import bcrypt from "bcrypt";

const run = async () => {
  const hash = await bcrypt.hash("bertil123", 10);
  console.log("Hash:", hash);
};
run();
