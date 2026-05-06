import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import { getActivities, deleteActivity } from "../api/activities";

import ActivityList from "./ActivityList";
import ActivityForm from "./ActivityForm";

export default function ActivitiesPage() {
  const { token, user } = useAuth();

  const [activities, setActivities] = useState([]);
  const [error, setError] = useState(null);

  const syncActivities = async () => {
    const data = await getActivities();
    setActivities(data);
  };

  useEffect(() => {
    syncActivities();
  }, []);

  async function handleDelete(activityId) {
    setError(null);

    try {
      const response = await deleteActivity(activityId, token);

      // FitnessTrac-KR returns { error, message } on failure
      if (response.error) {
        throw new Error(response.error);
      }

      // Refresh list after successful delete
      syncActivities();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <h1>Activities</h1>

      <ActivityList
        activities={activities}
        user={user}
        error={error}
        onDelete={handleDelete}
      />

      <ActivityForm syncActivities={syncActivities} />
    </>
  );
}
