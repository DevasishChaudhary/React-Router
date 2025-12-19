import React, { useState } from 'react'

const ServiceForm = ({addService}) => {
    const [service, setService] = useState({ name: "", description: "", status: "Active" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (service.name && service.description) {
      addService(service);
      setService({ name: "", description: "", status: "Active" });
    }
  };

  return (
    <div>
        <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <input type="text" placeholder="Service Name" value={service.name} onChange={e => setService({ ...service, name: e.target.value })} required />
      <input type="text" placeholder="Description" value={service.description} onChange={e => setService({ ...service, description: e.target.value })} required />
      <select value={service.status} onChange={e => setService({ ...service, status: e.target.value })}>
        <option>Active</option>
        <option>Inactive</option>
      </select>
      <button type="submit">Add Service</button>
    </form>
    </div>
  )
}

export default ServiceForm