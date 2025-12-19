import React from 'react'

const SearchBar = ({searchTerm, setSearchTerm}) => {
  return (
    <div>
        <input
      type="text"
      placeholder="Search services..."
      value={searchTerm}
      onChange={e => setSearchTerm(e.target.value)}
      style={{ marginBottom: "15px", padding: "5px", width: "250px" }}
    />
    </div>
  )
}

export default SearchBar