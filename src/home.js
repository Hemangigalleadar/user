import img2 from './img/saree3.jpg';
import img3 from './img/saree4.jpg.jpg';
import img4 from './img/saree2.jpg';
import img5 from './img/saree9.jpg';
import img6 from './img/soft_patola4.jpg';
import img7 from './img/kanjivaram.jpg';
import img8 from './img/saree12.jpg';
import img9 from './img/saree13.jpg';
import img10 from './img/saree7.jpg';
import img11 from './img/soft_silk1.jpg';
import img12 from './img/soft_silk.jpg';


function Home()
{
    return(
        <>
  <div className="carousel slide" data-bs-ride="carousel" id="demo">
        <div className="carousel-indicators">
            <button data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
            <button data-bs-target="#demo" data-bs-slide-to="1"></button>
            <button data-bs-target="#demo" data-bs-slide-to="2"></button>
        </div>
        <div className="carousel-inner">
            <div className="carousel-item active">
                <img src={img2} height="750px" width="100%" alt=''/>
                <div className="carousel-caption">

                </div>
            </div>




            


            <div className="carousel-item">
                <img src={img3} height="750px" width="100%" alt=''/>

            </div>

            <div className="carousel-item">
                <img src={img4} height="750px" width="100%" alt=''/>
            </div>
        </div>
        <button className="carousel-control-prev" data-bs-target="#demo" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" data-bs-target="#demo" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
        </button>
    </div>
    
    <div className="collection__header d-grid gap-md-64" >
        <div className="p-relative-md disable-scrollbars oy-auto m-zero"
            >
            <div className="s-header s-header--special p-sides">

                <h1 className="ts-default h2 m-zero tt-cap mt-4">New Arrivals</h1>
            </div>
        </div>
    </div>


    <div className="container">
  <div className="row">

    <div className="col-md-3 mt-4">
      <img src={img5} height="400px" width="250px" alt='' />
      <h3>Soft Silk</h3>
      <p>₹450</p>
      <button className="btn btn-primary">Buy</button>
    </div>

    <div className="col-md-3 mt-4">
      <img src={img6} height="400px" width="250px" alt='' />
      <h3>Soft Patola</h3>
      <p>₹450</p>
      <button className="btn btn-primary">Buy</button>
    </div>

    <div className="col-md-3 mt-4">
      <img src={img7} height="400px" width="250px" alt=''/>
      <h3>Kanjivaram</h3>
      <p>₹450</p>
      <button className="btn btn-primary">Buy</button>
    </div>

    <div className="col-md-3 mt-4">
      <img src={img8} height="400px" width="250px" alt=''/>
      <h3>Designer Saree</h3>
      <p>₹450</p>
      <button className="btn btn-primary">Buy</button>
    </div>

  </div>
</div>

<div className="container">
  <div className="row">

    <div className="col-md-3 mt-4">
      <img src={img9} height="400px" width="250px" alt=''/>
      <h3>Soft Silk saree</h3>
      <p>₹450</p>
      <button className="btn btn-primary">Buy</button>
    </div>

    <div className="col-md-3 mt-4">
      <img src={img10} height="400px" width="250px" alt=''/>
      <h3>Soft Patola</h3>
      <p>₹450</p>
      <button className="btn btn-primary">Buy</button>
    </div>

    <div className="col-md-3 mt-4">
      <img src={img11} height="400px" width="250px" alt=''/>
      <h3> pure Kanjivaram</h3>
      <p>₹450</p>
      <button className="btn btn-primary">Buy</button>
    </div>

    <div className="col-md-3 mt-4">
      <img src={img12} height="400px" width="250px" alt=''/>
      <h3>Designer Saree</h3>
      <p>₹450</p>
      <button className="btn btn-primary">Buy</button>
    </div>

  </div>
</div>
</>
      
    )
}

export default Home; 