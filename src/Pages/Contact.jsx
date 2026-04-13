import React, { useEffect, useState } from 'react'
import { Navbar } from '../Components/Navbar'
import "./Style.css"
import "./media.css"
import { Footer } from '../Components/Footer'
import axios from 'axios'
import contact_img from '../Images/ContactUs.jpg'
import { useNavigate } from 'react-router-dom'
import { UserNavbar } from '../User/UserNavbar'

export const Contact = () => {
    // const navigate = useNavigate();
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
        <div className="contact-page page-style">
            {(flag == true) ? <UserNavbar /> : <Navbar />}
            {/* <hr className='container section-seprator' /> */}
            <section className='contact-section'>
                <div className="container contact-content">
                    <div className="col-sm-6">
                        <img className='conatct-image' src={contact_img} alt="" />
                    </div>
                    <div className="col-sm-6">
                        <form action="" className="form contact-form">
                            <div className="form-group mb-4">
                                {/* <label className="form-label" htmlFor="user_name">Your Name</label> */}
                                <input type="text" name='user_name' placeholder='Your Name' id="user_name" className="form-control" />
                            </div>
                            <div className="form-group mb-4">
                                {/* <label className="form-label" htmlFor="user_email">Your Email</label> */}
                                <input type="text" name='user_email' placeholder='Your Email' id="user_email" className="form-control" />
                            </div>
                            <div className="form-group mb-4">
                                {/* <label className="form-label" htmlFor="contact">Your Name</label> */}
                                <input type="text" name='contact' placeholder='Contact No.' id="contact" className="form-control" />
                            </div>
                            <div className="form-group mb-4">
                                {/* <label className="form-label" htmlFor="subject">Subject</label> */}
                                <input type="text" name='subject' id="subject" placeholder='Subject' className="form-control" />
                            </div>
                            <div className="form-group mb-4">
                                {/* <label className="form-label" htmlFor="description">Description</label> */}
                                <input type="text" name='description' placeholder='Description' id="description" className="form-control" />
                            </div>
                            <div className="form-group mb-0">
                                <button className="btn btn-block btn-success" type="submit">Submit</button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    )
}
