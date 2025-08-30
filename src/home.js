import React from 'react';

import './HomePage.css'; 
import Carousel from 'react-bootstrap/Carousel'; 
import 'bootstrap/dist/css/bootstrap.min.css'; 

const HomePage = () => {
  return (
    <div className="home-container">
      

      <Carousel className="carousel-container">
        <Carousel.Item>
          <img className="d-block w-100" src="https://www.massgeneralbrigham.org/content/mgb-global/global/en/about/newsroom/articles/heart-bypass-surgery/_jcr_content/root/container_1214295969/image.coreimg.jpeg/1731522823463/patient-in-hospital-bed-2200x1200.jpeg" alt="Post Surgery Recovery" />
          <Carousel.Caption>
            <h3>Post-Surgery Recovery Tips</h3>
            <p>We offer personalized care plans to help you recover quickly and safely.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="https://www.goreymed.ie/sites/www.goreymed.ie/files/inline-images/Chronic%20Disease%20Management%20.jpeg" alt="Chronic Illness Management" />
          <Carousel.Caption>
            <h3>Chronic Illness Management</h3>
            <p>Discover solutions for managing chronic health conditions with ease.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="https://www.rafflesmedicalgroup.com/wp-content/uploads/2021/04/7-Essential-Tips-for-Mental-Wellness-960x540.jpg" alt="General Wellness" />
          <Carousel.Caption>
            <h3>General Wellness</h3>
            <p>Find tips and advice on maintaining your overall well-being.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      <div className="health-tips-container">
        <h4>Health Tips for You!</h4>
        <div className="tips">
          <div className="tip">
            <h3>Stay Hydrated</h3>
            <p>Drinking enough water is essential for proper bodily function. Aim for 8 glasses a day.</p>
          </div>
          <div className="tip">
            <h3>Exercise Regularly</h3>
            <p>Incorporate at least 30 minutes of physical activity into your daily routine to stay fit.</p>
          </div>
          <div className="tip">
            <h3>Eat a Balanced Diet</h3>
            <p>Ensure your meals include a variety of fruits, vegetables, whole grains, and lean proteins.</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HomePage;


