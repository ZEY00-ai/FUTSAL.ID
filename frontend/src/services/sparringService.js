import { delay } from './_delay'
import { mockSparringPosts, mockIncomingChallenges, myTeam } from '../data/mockSparring'

export const getMyTeam = () => delay(myTeam)

export const getSparringPosts = ({ city, level } = {}) => {
  let list = mockSparringPosts
  if (city) list = list.filter((p) => p.city === city)
  if (level) list = list.filter((p) => p.level === level)
  return delay(list)
}

export const getIncomingChallenges = () => delay(mockIncomingChallenges)

export const createSparringPost = (payload) =>
  delay({ id: 'sp-' + Date.now(), status: 'open', mine: true, verifiedCourt: !!payload.verifiedCourt, ...payload }, 500)

export const respondChallenge = (id, decision) => delay({ id, status: decision === 'accept' ? 'accepted' : 'rejected' }, 300)

export const challengePost = (postId, teamId) => delay({ postId, teamId, status: 'pending' }, 400)