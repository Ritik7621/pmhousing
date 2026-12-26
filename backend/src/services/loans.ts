import { connectDB, LoanInfo } from "@pmhousing/database";
import { plain } from "../utils/format";

// Only published loan information is public
export const listLoans = async () => {
  await connectDB();
  return plain<any[]>(await LoanInfo.find({ published: true }).sort({ provider: 1, name: 1 }).lean());
};
