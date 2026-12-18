import { useRef, useState } from "react";
import useAppStore from "../stores/useAppStore";

export default function Profile() {
  const { profile, setProfile, favorites } = useAppStore();
  const [saved, setSaved] = useState(false);
  // Uncontrolled inputs example: values are read from refs only on submit.
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setProfile({
      name: nameRef.current.value,
      email: emailRef.current.value,
      phone: phoneRef.current.value,
    });
    setSaved(true);
  };

  return (
    <div className="row justify-content-center">
      <div className="md:col-8 lg:col-6">
        <h2 className="mb-5">My Profile</h2>
        {saved && <div className="alert theme-success">✅ Profile saved. It will auto-fill the booking form.</div>}
        <form onSubmit={handleSubmit} className="card card-body shadow-sm">
          <div className="mb-5">
            <label className="form-label">Full name</label>
            <input ref={nameRef} defaultValue={profile.name} className="form-control" placeholder="Your name" />
          </div>
          <div className="mb-5">
            <label className="form-label">Email</label>
            <input ref={emailRef} defaultValue={profile.email} type="email" className="form-control" placeholder="you@example.com" />
          </div>
          <div className="mb-5">
            <label className="form-label">Phone</label>
            <input ref={phoneRef} defaultValue={profile.phone} className="form-control" placeholder="01xxxxxxxxx" />
          </div>
          <button className="btn btn-solid theme-primary w-100">Save Profile</button>
        </form>
        <p className="fg-2 mt-5">♥ Favorite doctors: {favorites.length}</p>
      </div>
    </div>
  );
}
