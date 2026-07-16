import { useParams, Link } from 'react-router-dom'
import Services_Data from '../assets/services_data'

const ServiceDetail = () => {
  const { serviceId } = useParams()
  const service = Services_Data.find((item) => item.slug === serviceId)

  if (!service) {
    return (
      <div style={{ padding: '100px 170px' }}>
        <h1>Service not found</h1>
        <Link to="/">Go back home</Link>
      </div>
    )
  }

  return (
    <div style={{ padding: '100px 170px' }}>
      <h3>{service.s_no}</h3>
      <h1>{service.s_name}</h1>
      <p>{service.full_desc}</p>
      <Link to="/">← Back to Home</Link>
    </div>
  )
}

export default ServiceDetail