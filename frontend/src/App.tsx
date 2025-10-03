import React, { useState } from "react";

import { UrlMapping } from "./types/url";
import { UrlForm } from "./features/url/components/UrlForm";
import { UrlList } from "./features/url/components/UrlList";

const App: React.FC = () => {
  const [urls, setUrls] = useState<UrlMapping[]>([]);

  const handleNewUrl = (newUrl: UrlMapping) => {
    setUrls((prev) => [newUrl, ...prev]);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">Bionic URL Shortener</h1>
      <UrlForm onNewUrl={handleNewUrl} />
      <UrlList urls={urls} />
    </div>
  );
};
export default App;
