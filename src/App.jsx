import React, { useState, useEffect } from 'react';

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const url = "https://api.github.com/users";

  const getUsers = async () => {
    try {
      const response = await fetch(url);
      const users = await response.json();
      setUsers(users);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl font-bold text-white">Loading...</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-800 p-8">
      <h1 className="text-center text-white text-3xl font-bold mb-10">
        React Application with GitHub API and useEffect
      </h1>

      {/* Grid Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
        {users.map((user) => {
          const { id, login, avatar_url, html_url } = user;
          return (
            <article key={id} className="bg-white p-4 rounded-sm flex items-center space-x-4 shadow-md">
              <img 
                src={avatar_url} 
                alt={login} 
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="overflow-hidden">
                <h4 className="font-bold text-slate-800 text-lg">{login}</h4>
                <a 
                  href={html_url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-blue-500 text-sm hover:underline truncate block"
                >
                  {html_url}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default App;