import { supabase } from '../lib/supabase';
import { CollaborativeTask, DepartmentReport } from '../types';

export const HubService = {
  /**
   * Récupère les tâches assignées à un département spécifique
   */
  async getDepartmentTasks(departmentId: string): Promise<CollaborativeTask[]> {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('department_id', departmentId)
      .order('dueDate', { ascending: true });

    if (error) throw new Error(error.message);
    return data as CollaborativeTask[];
  },

  /**
   * Soumet le livrable d'une équipe
   */
  async submitTaskDeliverable(taskId: string, documentUrl: string): Promise<void> {
    const { error } = await supabase
      .from('tasks')
      .update({ status: 'submitted', documentUrl })
      .eq('id', taskId);

    if (error) throw new Error(error.message);
  }
};