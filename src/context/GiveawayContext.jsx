import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CURRENT_GIVEAWAY,
  CURRENT_ENDED_WINNERS,
  GIFT_CARD_WINNER_DEMO,
  PREVIOUS_WINNERS,
  INITIAL_USER,
  GIVEAWAY_STATUS,
  CLAIM_STATUS,
} from '../data/giveawayData';

const GiveawayContext = createContext(null);

export const GiveawayProvider = ({ children }) => {
  const [viewState, setViewState] = useState('loading');
  const [giveawayStatus, setGiveawayStatus] = useState(GIVEAWAY_STATUS.ACTIVE);
  const [giveaway, setGiveaway] = useState(CURRENT_GIVEAWAY);
  const [user, setUser] = useState(INITIAL_USER);
  const [joinedPrizeIds, setJoinedPrizeIds] = useState([]);
  const [currentWinners] = useState(CURRENT_ENDED_WINNERS);
  const [previousWinners, setPreviousWinners] = useState(PREVIOUS_WINNERS);
  const [winnerRoleDemo, setWinnerRoleDemo] = useState('PHYSICAL_WINNER');
  const [claimStatus, setClaimStatus] = useState(CLAIM_STATUS.NOT_SUBMITTED);
  const [submittedClaimData, setSubmittedClaimData] = useState(null);
  const [revealStage, setRevealStage] = useState('revealed');

  useEffect(() => {
    const timer = setTimeout(() => {
      setViewState('success');
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  const triggerEndedState = useCallback(() => {
    setGiveawayStatus(GIVEAWAY_STATUS.ENDED);
    setRevealStage('selecting');
    setTimeout(() => {
      setRevealStage('revealed');
    }, 1500);
  }, []);

  const startNewGiveawayCycle = useCallback(() => {
    const archivedFromCurrent = currentWinners.map((w) => ({
      id: `ARCH-${w.id}-${Date.now()}`,
      giveawayId: w.giveawayId,
      giveawayName: w.giveawayName,
      maskedId: w.maskedId,
      prizeName: w.prizeName,
      prizeCategory: `${w.prizePosition} • ${w.prizeType === 'PHYSICAL' ? 'Physical' : 'Gift Card'}`,
      date: w.date,
      status: 'Winner Announced',
    }));

    setPreviousWinners((prev) => [...archivedFromCurrent, ...prev]);
    setJoinedPrizeIds([]);
    setClaimStatus(CLAIM_STATUS.NOT_SUBMITTED);
    setSubmittedClaimData(null);
    setGiveaway((prev) => ({
      ...prev,
      id: 'GW-2026-12',
      title: 'December Mega Rewards',
      endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    }));
    setGiveawayStatus(GIVEAWAY_STATUS.ACTIVE);
  }, [currentWinners]);

  const effectiveWinners = React.useMemo(() => {
    if (winnerRoleDemo === 'GIFT_CARD_WINNER') {
      return [
        CURRENT_ENDED_WINNERS[0],
        GIFT_CARD_WINNER_DEMO,
        CURRENT_ENDED_WINNERS[2],
        CURRENT_ENDED_WINNERS[3],
      ];
    }
    if (winnerRoleDemo === 'NON_WINNER') {
      return CURRENT_ENDED_WINNERS.map((w) =>
        w.userId === user.userId ? { ...w, userId: 'VE88310', maskedId: 'VE****10' } : w
      );
    }
    return currentWinners;
  }, [winnerRoleDemo, currentWinners, user.userId]);

  const matchedWinRecord = React.useMemo(() => {
    if (!user.isLoggedIn || giveawayStatus !== GIVEAWAY_STATUS.ENDED) return null;
    return effectiveWinners.find((w) => w.userId === user.userId) || null;
  }, [user.isLoggedIn, user.userId, giveawayStatus, effectiveWinners]);

  const joinGiveawayPrize = async (prize) => {
    if (!user.isLoggedIn) {
      return { ok: false, code: 'LOGIN_REQUIRED', message: 'Please log in to participate.' };
    }
    if (giveawayStatus !== GIVEAWAY_STATUS.ACTIVE) {
      return { ok: false, code: 'GIVEAWAY_NOT_ACTIVE', message: 'This giveaway is not currently active.' };
    }
    if (joinedPrizeIds.includes(prize.id)) {
      return { ok: false, code: 'ALREADY_PARTICIPATING', message: 'Your entry has already been recorded.' };
    }

    const currentBalance = user.balances[prize.entryCurrency] ?? 0;
    if (currentBalance < prize.entryFee) {
      return {
        ok: false,
        code: 'INSUFFICIENT_BALANCE',
        message: `You need ${prize.entryFee - currentBalance} more ${prize.entryCurrency} to join.`,
      };
    }

    await new Promise((res) => setTimeout(res, 900));

    setUser((prev) => ({
      ...prev,
      entries: prev.entries + 1,
      balances: {
        ...prev.balances,
        [prize.entryCurrency]: prev.balances[prize.entryCurrency] - prize.entryFee,
      },
    }));

    setJoinedPrizeIds((prev) => [...prev, prize.id]);

    setGiveaway((prev) => ({
      ...prev,
      totalParticipants: prev.totalParticipants + 1,
      prizes: prev.prizes.map((p) =>
        p.id === prize.id ? { ...p, participants: p.participants + 1 } : p
      ),
    }));

    return { ok: true };
  };

  const submitPrizeClaim = async (formData) => {
    await new Promise((res) => setTimeout(res, 900));
    setSubmittedClaimData(formData);
    setClaimStatus(CLAIM_STATUS.SUBMITTED);
    return { ok: true };
  };

  const toggleLogin = () => setUser((prev) => ({ ...prev, isLoggedIn: !prev.isLoggedIn }));

  const setLowBalanceDemo = (isLow) => {
    setUser((prev) => ({
      ...prev,
      balances: isLow
        ? { VEs: 120, SVEs: 180, Tokens: 600 }
        : { VEs: 850, SVEs: 1200, Tokens: 3500 },
    }));
  };

  const retryLoad = () => {
    setViewState('loading');
    setTimeout(() => setViewState('success'), 1100);
  };

  const value = {
    viewState,
    setViewState,
    retryLoad,
    giveaway,
    giveawayStatus,
    setGiveawayStatus,
    triggerEndedState,
    startNewGiveawayCycle,
    revealStage,
    user,
    setUser,
    toggleLogin,
    setLowBalanceDemo,
    joinedPrizeIds,
    joinGiveawayPrize,
    effectiveWinners,
    previousWinners,
    setPreviousWinners,
    matchedWinRecord,
    winnerRoleDemo,
    setWinnerRoleDemo,
    claimStatus,
    setClaimStatus,
    submittedClaimData,
    submitPrizeClaim,
  };

  return <GiveawayContext.Provider value={value}>{children}</GiveawayContext.Provider>;
};

export const useGiveaway = () => {
  const ctx = useContext(GiveawayContext);
  if (!ctx) throw new Error('useGiveaway must be used inside GiveawayProvider');
  return ctx;
};