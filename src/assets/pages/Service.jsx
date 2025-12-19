import React, { useState } from 'react'
import SearchBar from '../components/SearchBar'
import ServiceCard from '../components/ServiceCard'
import ServiceForm from '../components/ServiceForm'

const Service = () => {
      const [services, setServices] = useState([
    { id: 1, name: "Web Development", description: "Building responsive websites", status: "Active" },
    { id: 2, name: "Mobile App", description: "iOS & Android apps", status: "Active" },
    { id: 3, name: "SEO Services", description: "Improve website ranking", status: "Inactive" }
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addService = (service) => {
    service.id = Date.now();
    setServices([...services, service]);
  };

  const deleteService = (id) => {
    setServices(services.filter(s => s.id !== id));
  };

  const editService = (updatedService) => {
    setServices(services.map(s => (s.id === updatedService.id ? updatedService : s)));
  };

  const filteredServices = services.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div>
        <div style={{ padding: "20px" }}>
      <h2>Services</h2>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <ServiceForm addService={addService} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginTop: "20px" }}>
        {filteredServices.map(service => (
          <ServiceCard key={service.id} service={service} deleteService={deleteService} editService={editService} />
        ))}
      </div>
    </div>
    </div>
  )
}

export default Service