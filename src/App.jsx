import React,{useState,useEffect} from 'react'
import axios from 'axios'
import { Link } from 'react-router';
import { FaEye,FaCartArrowDown } from "react-icons/fa";

export default function App() {

    const [produits, setProduits] = useState([])

    async function getPosts() {
        try {
            const response = await axios.get("https://fakestoreapiserver.reactbd.org/api/products");
            setProduits(response.data.data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getPosts()
    }, [])

  return (
    <main className="container my-3">
      <h3 className="text-center">Tous les produits</h3>
      <section className="row">
        {produits.map((produit) => (
          <div className="col-lg-3 col-md-6" key={produit._id}>
            <div className="card mb-3">
            <img src={produit.image} className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-title">{produit.title}</h5>
                <p className="card-text">{produit.description.slice(0,50)}...</p>
                <p>
                    Prix : <strong>{produit.price} XAF</strong><br />
                    Categorie : <strong>{produit.category}</strong>
                </p>
                <p>
                    <Link to={`produit/${produit._id}`} className="fs-4 text-danger me-5" role='button'>
                        <FaEye />
                    </Link>
                    <button className="fs-4" role='button'>
                        <FaCartArrowDown />
                    </button>
                </p>
            </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}
