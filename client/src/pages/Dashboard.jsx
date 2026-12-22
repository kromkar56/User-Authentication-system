import { useAuth } from '../context/AuthContext';

function formatDate(value) {
  return new Date(value).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <div className="dashboard-head">
        <div>
          <h1>Hi, {user.name.split(' ')[0]}</h1>
          <p className="muted">This page is only visible when you are logged in.</p>
        </div>
        <span className={`badge badge-${user.role}`}>{user.role}</span>
      </div>

      <section className="card">
        <h2>Your information</h2>
        <dl className="info-list">
          <div>
            <dt>Name</dt>
            <dd>{user.name}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{user.role}</dd>
          </div>
          <div>
            <dt>Member since</dt>
            <dd>{formatDate(user.createdAt)}</dd>
          </div>
        </dl>
      </section>

      <section className="card">
        <h2>Session</h2>
        <p className="muted">
          Your login token is stored in this browser and expires after 1 hour. After that you
          have to log in again.
        </p>
      </section>
    </div>
  );
}
