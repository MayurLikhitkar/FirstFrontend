import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import "../Pages/Style.css"
import "../Pages/media.css"

export const CompaniesSection = () => {
    const [companies, setCompanies] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:4000/api/manage-company").then((res) => {
            setCompanies(res.data.companydata);
        }).catch((err) => {
            console.log("Manage Company Error", err)
        })
    }, [])
    console.log(companies)
    return (
        <section className='company-section section-style'>
            <div className="container">
                <div className='section-heading'>
                    <h2 className='section-head'>Our Companies</h2>
                </div>
                <div className="row justify-content-center">
                    {companies.map((items, index) => {
                        return (
                            <div key={index} className="col-sm-6 col-lg-4 my-1 my-md-3">
                                <div className="cat-card cat-links">{items.company_name}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
