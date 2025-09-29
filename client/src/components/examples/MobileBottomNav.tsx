import MobileBottomNav from '../MobileBottomNav'

export default function MobileBottomNavExample() {
  return (
    <div className="relative h-96 bg-muted/20 rounded-lg overflow-hidden">
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-4">Mobile View Simulation</h3>
        <p className="text-muted-foreground mb-4">This demonstrates the mobile bottom navigation.</p>
        <p className="text-sm text-muted-foreground">
          On mobile devices, this navigation would be fixed to the bottom of the screen.
        </p>
      </div>
      
      {/* Simulated mobile bottom navigation */}
      <div className="absolute bottom-0 left-0 right-0">
        <MobileBottomNav />
      </div>
    </div>
  )
}