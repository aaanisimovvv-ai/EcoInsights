import EmptyStates, { NoPhotosState, NoMapResultsState, NoChallengesState, NetworkErrorState } from '../EmptyStates'

export default function EmptyStatesExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      <NoPhotosState />
      <NoMapResultsState />
      <NoChallengesState />
      <NetworkErrorState />
      <EmptyStates type="no_messages" />
      <EmptyStates type="general_error" />
    </div>
  )
}