#!/bin/bash
BIN=$1

time \
node shuffler/main make \
  --bin "$BIN" \
  --enemyDropRandomizer.on \
  --gearRandomizer.on \
  --hinter.options \
  --hinter.seedName \
  --hinter.stageLinks \
  --itemRandomizer.on \
  --musicShuffler.on \
  --patcher.list=assignUniqueIdToRelicAfterDrawbridge \
  --patcher.list=hastenSecretPlatform \
  --patcher.list=normalizeAbandonedMine \
  --patcher.list=normalizeAlchemyLaboratory \
  --patcher.list=normalizeCastleEntrance \
  --patcher.list=normalizeClockTower \
  --patcher.list=normalizeLongLibrary \
  --patcher.list=normalizeMarbleGallery \
  --patcher.list=normalizeOlroxsQuarters \
  --patcher.list=normalizeUndergroundCaverns \
  --patcher.list=preventSoftlocksAfterDefeatingScylla \
  --patcher.list=showMinutesAndSecondsInClockRoom \
  --patcher.list=simplifyGearPuzzle \
  --patcher.list=useCustomColorsOnTheMap \
  --patcher.on \
  --rewardShuffler.method=chained \
  --rewardShuffler.on \
  --roomShuffler.on \
  --seed=PettyTiger63754 \
  --stageShuffler.on
