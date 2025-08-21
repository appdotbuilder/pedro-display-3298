function App() {
  // Simple direct display of the name "Pedro" as requested
  const name = "Pedro";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="text-center p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
        <div className="text-8xl mb-6">👋</div>
        <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
          Hello!
        </h1>
        <div className="text-4xl font-semibold text-gray-800 mb-6">
          My name is{' '}
          <span className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {name}
          </span>
        </div>
        <div className="text-lg text-gray-500">
          Welcome to our simple web application! ✨
        </div>
      </div>
    </div>
  );
}

export default App;