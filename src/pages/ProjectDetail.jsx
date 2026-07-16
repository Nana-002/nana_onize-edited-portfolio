import { useParams, Link } from 'react-router-dom'
import mywork_data from '../assets/mywork_data'

const ProjectDetail = () => {
  const { projectId } = useParams()
  const project = mywork_data.find((item) => item.slug === projectId)

  if (!project) {
    return (
      <div style={{ padding: '100px 170px' }}>
        <h1>Project not found</h1>
        <Link to="/">Go back home</Link>
      </div>
    )
  }

  return (
    <div style={{ padding: '100px 170px' }}>
      <img src={project.w_img} alt={project.title} style={{ width: '100%', maxWidth: '600px', borderRadius: '20px' }} />
      <h1>{project.title}</h1>
      <a href="#" target="_blank" rel="noopener noreferrer">Visit Live Site →</a>
      <br /><br />
      <Link to="/">← Back to Home</Link>
    </div>
  )
}

export default ProjectDetail