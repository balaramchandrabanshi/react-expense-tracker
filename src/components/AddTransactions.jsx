import {
  RiAddLargeLine,
  RiCalendar2Line,
  RiExchangeDollarLine,
  RiResetLeftFill,
} from "@remixicon/react";
import bulbLogo from "../assets/bulbLogo.png";
import tickIcon from "../assets/tickIcon.webp"
import { useState } from "react";

const AddTransactions = () => {
const [type, setType] = useState("expense");


  return (
    <div className="flex items-start gap-8">
      {/* left-section */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <img
            src="https://imgs.search.brave.com/1a4ZrI8Qyist_xBjkmgs994NkvXn_5b6UZKDicl7ZEk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wODkv/MDU0LzY5Ni9zbWFs/bC9ibHVlLWFuZC13/aGl0ZS1wbHVzLXNp/Z24tYnV0dG9uLTNk/LWljb24tZm9yLWFk/ZC1hbmQtY3JlYXRl/LWFjdGlvbnMtZnJl/ZS1wbmcucG5n"
            width={100}
            height={100}
            alt=""
          />
          <div>
            <h3 className="text-3xl font-bold">Add Transaction</h3>
            <p>Record your new expense or income</p>
          </div>
        </div>

        <form className="bg-white rounded-xl p-6 mt-5 shadow-sm">
          <div className="flex flex-col gap-5">
            <div className="flex gap-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700 mb-2">Type</p>
                <div className="flex items-center gap-4 py-3">
                  <button
                  type="button"
                  onClick={() => setType("expense")}
                  className={`cursor-pointer px-4 py-2 rounded-lg ${type === 'expense' ? "bg-blue-600 text-white " : "bg-gray-100 text-gray-700"}`}
                  >
                    Expense
                  </button>

                  <button
                  type="button"
                  onClick={() => setType("income")}
                  className={`cursor-pointer px-4 py-2 rounded-lg ${type === "income" ? "bg-green-600 text-white " : "bg-gray-100 text-gray-700"}`}
                  >
                    Income

                  </button>
                </div>
              </div>

              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Category
                </p>
                <select
                  className="w-full border rounded-lg p-3 bg-white outline-none"
                  name="category"
                >
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Transport">Transport</option>
                  <option value="Bills">Bills</option>
                  <option value="Education">Education</option>
                  <option value="Entertainment">Entertainment</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex gap-4 w-full">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Amount
                  </p>
                  <div className="flex border rounded-lg">
                    <span className="p-3 border-r">
                      <RiExchangeDollarLine />
                    </span>
                    <input
                      type="number"
                      placeholder="0.00"
                      className="w-full min-w-0 p-3 outline-none"
                    />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-700 mb-2">Date</p>
                  <div className="flex border rounded-lg">
                    <span className="p-3 border-r">
                      <RiCalendar2Line />
                    </span>
                    <input
                      type="date"
                      className="w-full min-w-0 p-3 outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full">
              <p className="text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </p>

              <input
                className="w-full p-3 border rounded-lg"
                type="text"
                placeholder="Add a note... (e.g. Lunch with friends)"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition-colors text-white px-3 py-2.5 rounded-lg"
              >
                <RiAddLargeLine /> <span>Add Transaction</span>
              </button>
              <button
                type="reset"
                className="flex items-center gap-2 bg-gray-300 hover:bg-gray-400 transition-colors px-3 py-2.5 rounded-lg"
              >
                <RiResetLeftFill /> <span>Reset</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* right-section */}
      <div className="bg-white w-96 shrink-0 rounded-xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <img src={bulbLogo} width={50} height={50} alt="" />
          <h3>Quick Tips</h3>
        </div>

        <ul className="pb-5 border-b space-y-3">
          <li className="flex gap-3">
            <img
            className="w-8 h-8 object-cover"
            src={tickIcon} alt="" />
            <p>Choose the Correct Type <br />
            (Expense or Income).</p>
          </li>
          <li className="flex gap-3">
            <img
            className="w-8 h-8 object-cover"
            src={tickIcon} alt="" />
            <p>Select a relevant category.</p>
          </li>

          <li className="flex gap-3">
            <img
            className="w-8 h-8 object-cover"
            src={tickIcon} alt="" />
            <p>
            Add a short description <br />
            (If needed).</p>
          </li>

        </ul>

        
      </div>
    </div>
  );
};

export default AddTransactions;
