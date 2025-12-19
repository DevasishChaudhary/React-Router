import React, { useState } from 'react';

const ServiceCard = ({ service, deleteService, editService }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedService, setEditedService] = useState({ ...service });

  const handleEdit = () => {
    editService(editedService);
    setIsEditing(false);
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", width: "250px", borderRadius: "8px" }}>
      {isEditing ? (
        <div>
          <input
            type="text"
            value={editedService.name}
            onChange={(e) =>
              setEditedService({ ...editedService, name: e.target.value })
            }
          />

          <input
            type="text"
            value={editedService.description}
            onChange={(e) =>
              setEditedService({ ...editedService, description: e.target.value })
            }
          />

          <select
            value={editedService.status}
            onChange={(e) =>
              setEditedService({ ...editedService, status: e.target.value })
            }
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <button onClick={handleEdit}>Save</button>
        </div>
      ) : (
        <div>
          <h3>{service.name}</h3>
          <p>{service.description}</p>
          <p>Status: {service.status}</p>

          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => deleteService(service.id)}>Delete</button>
        </div>
      )}
    </div>
  );
};

export default ServiceCard;