import React from 'react'
import { Link } from 'react-router-dom'
import './Mywork.css'
import mywork_data from '../../assets/mywork_data'
import arrow_icon from '../../assets/arrow_icon.svg'

const MyWork = () => {
  return (
    <div className='mywork'>
        <div className="mywork-title">
            <h1>My latest work</h1>
        </div>

        <div className="mywork-container">
            {mywork_data.map((work, index) => {
                if (work.type === "project") {
                    return (
                        <Link key={index} to={`/work/${work.slug}`} className="mywork-item">
                            <img src={work.w_img} alt={work.title} />
                            <p className="mywork-caption">{work.title}</p>
                        </Link>
                    )
                } else {
                    return (
                        <div key={index} className="mywork-item">
                            <img src={work.w_img} alt={work.title} />
                            <p className="mywork-caption">{work.title}</p>
                        </div>
                    )
                }
            })}
        </div>
        <div className="mywork-showmore">
            <p>Show More</p>
            <img src={arrow_icon} alt=''/>
        </div>
    </div>
  )
}

export default MyWork