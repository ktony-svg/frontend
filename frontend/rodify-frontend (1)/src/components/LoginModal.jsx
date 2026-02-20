import { motion } from "framer-motion";

function LoginModal({ onClose }) {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-2xl p-8 w-[90%] sm:w-[400px] shadow-lg"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-3 border rounded-md dark:bg-gray-700 dark:border-gray-600"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 border rounded-md dark:bg-gray-700 dark:border-gray-600"
        />
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-md mb-3">
          Sign In
        </button>
        <button
          onClick={onClose}
          className="w-full text-gray-600 hover:text-red-500 transition"
        >
          Cancel
        </button>
      </motion.div>
    </motion.div>
  );
}

export default LoginModal;
