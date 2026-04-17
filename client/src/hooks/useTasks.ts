import { useState, useEffect } from 'react';
import { HubService } from '../services/hub.service';
import { CollaborativeTask } from '../types';

export const useTasks = (departmentId: string) => {
  const [tasks, setTasks] = useState<CollaborativeTask[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const data = await HubService.getDepartmentTasks(departmentId);
        setTasks(data);
      } catch (err: any) {
        setError(err.message || 'Erreur lors de la récupération des tâches');
      } finally {
        setLoading(false);
      }
    };

    if (departmentId) {
      fetchTasks();
    }
  }, [departmentId]);

  return { tasks, loading, error };
};