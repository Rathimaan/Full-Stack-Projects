import React, { useState, useEffect } from 'react';
import httpService from '../../services/httpService';
// ✅ only one import
import './AddResource.css';

const AddResource = () => {
  const [formData, setFormData] = useState({
    description: '',
    resourceType: '',
    availability: ''
  });

  const [resourceList, setResourceList] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [responseMessage, setResponseMessage] = useState('');
  const [showError, setShowError] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const res = await httpService.get('/api/institution/resources'); // ✅ Uses httpService
      setResourceList(res.data);
    } catch (err) {
      setShowError(true);
      setErrorMessage('An error occurred while fetching the resources');
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { description, resourceType, availability } = formData;

    if (!description || !resourceType || !availability) {
      setShowError(true);
      setErrorMessage('Please fill in all required fields');
      return;
    }

    try {
      await httpService.post('/api/institution/resource', formData); // ✅ Uses httpService
      setShowMessage(true);
      setResponseMessage('Resource added successfully');
      setFormData({ description: '', resourceType: '', availability: '' });
      fetchResources();
    } catch (err) {
      setShowError(true);
      setErrorMessage('An error occurred while adding the resource');
    }
  };

  return (
    <div className="add-resource">
      <h2>Add Resource</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="description">Description</label>
          <input
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="resourceType">Resource Type</label>
          <input
            id="resourceType"
            name="resourceType"
            value={formData.resourceType}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="availability">Availability</label>
          <input
            id="availability"
            name="availability"
            value={formData.availability}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Add Resource</button>
      </form>

      {showError && <div className="error-message">{errorMessage}</div>}
      {showMessage && <div className="success-message">{responseMessage}</div>}

      {resourceList.length > 0 && (
        <div>
          <h2>Resources</h2>
          <ul>
            {resourceList.map((resource, index) => (
              <li key={index}>
                {resource.description} - {resource.resourceType} - {resource.availability}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AddResource;
