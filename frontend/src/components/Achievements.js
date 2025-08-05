import React from 'react';
import styled from 'styled-components';
import codechefCert from '../assets/codechef_java_certification.pdf';
import javaCert from '../assets/java_certification.pdf';
import sqlCert from '../assets/SQL_certification.pdf';

import tataCert from '../assets/Tata_virtual_internship_completion_certificate.pdf';

const AchievementsContainer = styled.div`
  min-height: 100vh;
  padding: 80px 40px 20px;
  background-color: #0A192F;
  @media (max-width: 900px) {
    padding: 80px 10px 20px;
  }
`;

const Header = styled.h2`
  text-align: left;
  margin-left: 20px;
  padding-top: 20px;
  font-size: 2.5rem;
  color: #64FFDA;
  margin-bottom: 30px;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -10px;
    width: 60px;
    height: 4px;
    background: #64FFDA;
    border-radius: 2px;
  }
  @media (max-width: 600px) {
    font-size: 1.5rem;
    margin-left: 0;
    margin-bottom: 16px;
    padding-top: 10px;
  }
`;

const AchievementsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 10px;
  }
`;

const Achievement = styled.a`
  background: #112240;
  padding: 25px;
  border-radius: 12px;
  border-left: 4px solid #64FFDA;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease;
  color: #CCD6F6;
  text-decoration: none;
  cursor: pointer;
  display: block;

  h3 {
    color: #64FFDA;
    margin-bottom: 15px;
    @media (max-width: 600px) {
      font-size: 1.1rem;
      margin-bottom: 8px;
    }
  }

  p {
    color: #8892B0;
    line-height: 1.6;
    @media (max-width: 600px) {
      font-size: 0.95rem;
    }
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 12px rgba(0, 0, 0, 0.3);
  }
  @media (max-width: 600px) {
    padding: 12px;
  }
`;

function Achievements() {
  return (
    <AchievementsContainer>
      <Header>Achievements</Header>
      <AchievementsGrid>
        <Achievement href={codechefCert} target="_blank" rel="noopener noreferrer">
              <h3>CodeChef Java Certification</h3>
              <p>Certified in Java programming through CodeChef certification.</p>
            </Achievement>

            <Achievement href={sqlCert} target="_blank" rel="noopener noreferrer">
              <h3>SQL Certification</h3>
              <p>Certified in SQL from 365 Data Science course.</p>
            </Achievement>

            
              <Achievement href={javaCert} target="_blank" rel="noopener noreferrer">
              <h3>Java Certification</h3>
             <p>Certified in Core Java from recognized platform (Naresh I Technologies).</p>
            </Achievement>


            <Achievement href={tataCert} target="_blank" rel="noopener noreferrer">
              <h3>Virtual Internship (Tata)</h3>
              <p>Data	Visualisation:	Empowering	Business with	Effective	Insights.</p>
            </Achievement>
            

      </AchievementsGrid>
    </AchievementsContainer>
  );
}

export default Achievements;