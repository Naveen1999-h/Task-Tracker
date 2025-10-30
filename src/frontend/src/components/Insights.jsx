cat << 'EOF' > src/components/Insights.jsx
import React, { useEffect, useState } from 'react';
import api from '../api/api';
export default function Insights({ reload }) {
  const [data, setData] = useState(null);
  useEffect(() => { api.get('/insights').then(r => setData(r.data)); }, [reload]);
  return (
    <div>
      <h3>Insights</h3>
      {data ? <p>{data.message}</p> : <p>Loading...</p>}
    </div>
  );
}