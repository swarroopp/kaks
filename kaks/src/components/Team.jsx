import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './Team.css';

function Team() {
  const teamMembers = [
    {
      category: "Club Coordinators",
      members: [
        { name: 'Manas Gopisetti', role: 'Club Co-ordinator', image: 'https://example.com/manas.jpg' },
        { name: 'Hasini Bolloji', role: 'Club Coordinator', image: 'https://example.com/hasini.jpg' }
      ]
    },
    {
      category: "Technical Team",
      members: [
        { name: 'Sreenidhi', role: 'Technical Co-ordinator', image: 'https://example.com/sreenidhi.jpg' },
        { name: 'Vipul Atluri', role: 'Technical Co-ordinator', image: 'https://example.com/vipul.jpg' }
      ]
    },
    {
      category: "Design & Outreach",
      members: [
        { name: 'Mahesh Patnala', role: 'Design Co-ordinator', image: 'https://example.com/mahesh.jpg' },
        { name: 'Siddharth', role: 'Outreach Co-ordinator', image: 'https://example.com/siddharth.jpg' }
      ]
    },
    {
      category: "Finance & Operations",
      members: [
        { name: 'Sai Kiran', role: 'Finance Co-ordinator', image: 'https://example.com/sai_kiran.jpg' },
        { name: 'Riteesh Dath', role: 'Operations Co-ordinator', image: 'https://example.com/riteesh_dath.jpg' }
      ]
    },
    {
      category: "Entrepreneurship",
      members: [
        { name: 'Karthikeya Busupalli', role: 'Entrepreneurship Co-ordinator', image: 'https://example.com/karthikeya.jpg' },
        { name: 'Swaroop Mallidi', role: 'Entrepreneurship Co-ordinator', image: 'https://example.com/swaroop.jpg' }
      ]
    }
  ];

  return (
    <div className="team-container">
      <div className="title">
        <h2 className='tt'>Meet the Team</h2>
        <p>Meet our dedicated team members who make it all happen.</p>
      </div>
      <div className="team-grid">
        {teamMembers.map((section, index) => (
          <div key={index} className="team-section">
            <h3 className="section-title">{section.category}</h3>
            <div className="members-grid">
              {section.members.map((member, memberIndex) => (
                <div key={memberIndex} className="member-card">
                  <div className="member-image">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="member-info">
                    <h4>{member.name}</h4>
                    <p>{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Team
