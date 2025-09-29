import TreeStatusBadge from '../TreeStatusBadge'

export default function TreeStatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      <TreeStatusBadge status="healthy" />
      <TreeStatusBadge status="warning" />  
      <TreeStatusBadge status="danger" />
      <TreeStatusBadge status="info" />
    </div>
  )
}