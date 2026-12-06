import LegacyFrame from '../../components/LegacyFrame'
import { useLocation } from 'react-router-dom'

export default function TaskDetailPage() {
  const { search } = useLocation()
  return <LegacyFrame src={`/neufire-task-detail.html${search}`} title="任务详情" />
}
