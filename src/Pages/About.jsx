import React, { useEffect, useState } from 'react'
import { Navbar } from '../Components/Navbar'
import "./Style.css"
import "./media.css"
import { Footer } from '../Components/Footer'
import axios from 'axios'
import about_img from '../Images/AboutUs.jpg'
import { useNavigate } from 'react-router-dom'
import { UserNavbar } from '../User/UserNavbar'

export const About = () => {
    const navigate = useNavigate();
    const [flag, setFlag] = useState(false);
    useEffect(() => {
        axios.get("http://localhost:4000/api/authorization-check", {
            headers: { "Authorization": `Bearer ` + localStorage.getItem("userTokenId") }
        }).then((res) => {
            if (res.data.success == true) {
                setFlag(true);
            } else {
                setFlag(false)
            }
        }).catch((err) => {
            console.log("Authorization Error", err);
        })
    }, [])
    return (
        <div className="about-page page-style">
            {(flag == true) ? <UserNavbar /> : <Navbar />}
            {/* <hr className='container section-seprator' /> */}
            <section className='about-section'>
                <div className="container about-content">
                    <div className="col-sm-6">
                        <img className='about-image' src={about_img} alt="" />
                    </div>
                    <div className="col-sm-6">
                        <p className='about-para'>
                            Welcome to Job Compass, your premier destination for connecting job seekers with employers across diverse industries. At Job Compass, we understand the challenges and frustrations that come with job hunting and recruitment. That's why we've created a user-friendly platform that streamlines the process for both job seekers and employers.
                        </p>
                        <p className='about-para'>
                            Our mission is simple: to bridge the gap between talented individuals seeking employment opportunities and organizations in need of skilled professionals. Whether you're a recent graduate, a seasoned professional, or a company looking to expand your team, Job Compass is here to empower you in your career journey.
                        </p>
                        <p className='about-para'>
                            Join our thriving community today and unlock endless possibilities for growth and success. Together, let's redefine the way people find jobs and businesses build their teams.
                        </p>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    )
}
