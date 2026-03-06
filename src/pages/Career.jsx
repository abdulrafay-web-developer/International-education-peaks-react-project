import "./Career.css";
import { FaSearch } from "react-icons/fa";

function HeroSection() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero2">
        <div className="hero-overlay">
          <h1>Find your dream study in minutes.</h1>
          <p>
            Discover thousands of schools, degrees, and language schools
            worldwide!
          </p>
        </div>

        {/* SEARCH BAR (OVER HERO) */}
<div className="search-bar">
  <div className="field">
    <label>Location</label>
    <select>
      <option>Select location</option>
      <option>United Kingdom</option>
      <option>Germany</option>
      <option>United States</option>
      <option>Australia</option>
      <option>France</option>
      <option>Canada</option>
    </select>
  </div>

  <div className="field">
    <label>Institution</label>
    <select>
      <option>Select institution</option>
      <option>Aberystwyth University</option>
      <option>Acibadem University</option>
      <option>AWFIS Gdansk</option>
      <option>University of Bayreuth</option>
      <option>BIMM University</option>
    </select>
  </div>

  <div className="field">
    <label>Department</label>
    <select>
      <option>Select department</option>
      <option>Computer Science</option>
      <option>Software Engineering</option>
      <option>Business Administration</option>
      <option>Medicine</option>
      <option>Engineering</option>
    </select>
  </div>

  <div className="field">
    <label>Program level</label>
    <select>
      <option>Select program level</option>
      <option>Bachelor</option>
      <option>Master</option>
      <option>PhD</option>
      <option>Foundation</option>
      <option>Diploma</option>
    </select>
  </div>

  <button className="search-btn1">
    <FaSearch />
  </button>
</div>
</section>
      <section className="content">
<div className="left">
<h2>
A digital application for hundreds of universities around the world
</h2>


<p>
Uni4Edu is your one-stop platform for finding and applying to over 5,000
programs at top-ranked universities in over 100 locations worldwide—
without the need to research each school or country separately. You can
easily compare universities, explore study destinations, review entry
requirements, and assess your eligibility in just a few clicks.
Whether you’re aiming for undergraduate, postgraduate, or pathway
programs, Uni4Edu allows you to find the right match and apply directly
to multiple institutions, all through a single, smart, and secure
online system.
</p>


<button className="main-btn">Explore university programs</button>
</div>


<div className="right">
{/* yellow background shape */}
<div className="yellow-bg" />


<img src="/images/img 2.png" alt="student" className="student" />


<div className="card c2">
<img src="/images/courses-program.png" alt="" className="small-img" />
<div>
<strong>50,000 +</strong>
<span>Courses and programs</span>
</div>
</div>


<div className="card c1">
<img src="/images/school-university.png" alt="" className="small-img" />
<div>
<strong>600 +</strong>
<span>Schools and universities</span>
</div>
</div>


<div className="card c3">
<img src="/images/student-dentination.png" alt="" className="small-img" />
<div>
<strong>150 +</strong>
<span>Study destinations</span>
</div>
</div>
</div>
</section>

    </>
  );
}

export default HeroSection;
