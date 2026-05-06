export default function ActivityList({ activities, user, error, onDelete }) {
  return (
    <div>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {activities.map((activity) => (
          <li key={activity.id}>
            {activity.name}

            {user && (
              <button onClick={() => onDelete(activity.id)}>Delete</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
