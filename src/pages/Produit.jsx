import React,{useState,useEffect} from 'react'
import { useParams } from 'react-router'
import axios from 'axios'
import { FaCartArrowDown } from "react-icons/fa";

export default function Produit() {

    const { id } = useParams()

        const [produit, setProduit] = useState(null)

    async function getPost() {
        try {
            const response = await axios.get(`https://fakestoreapiserver.reactbd.org/api/products/${id}`);
            setProduit(response.data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getPost()
    }, [id])

  return (
    <main className="container my-3">
      {
        produit &&
        <div className="row">
            <div className="col-lg-12">
                <div className="card mb-3">
                <img src={produit.image} className="card-img-top" alt="..."/>
                <div className="card-body">
                    <h5 className="card-title">{produit.title}</h5>
                    <p className="card-text">{produit.description}</p>
                    <p>
                        Prix : <strong>{produit.price} XAF</strong><br />
                        Categorie : <strong>{produit.category}</strong>
                    </p>
                    <button className="fs-4" role='button'>
                        <FaCartArrowDown />
                    </button>
                </div>
                </div>
            </div>
        </div>
      }
    </main>
  )
}
