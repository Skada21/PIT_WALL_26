function installLiveRaceOverride(){
/* Live race simulation override */
state.currentStandings = state.currentStandings?.length ? state.currentStandings : drivers.map(driver => [driver[0], driver[1], '0']);
drivers.forEach(driver => { driver[2] = '0'; });
state.constructorStandings = state.constructorStandings?.length ? state.constructorStandings : teams.map(team => [team[0], '0']);
state.completedResults = state.completedResults || [];
state.seasonPoints = state.seasonPoints || {driver:0,constructor:0};
state.racePoints = 0;
state.seasonTeamChosen = Boolean(state.seasonTeamChosen);
state.selectedTeam = state.seasonTeamChosen ? state.selectedTeam : null;
state.selectedTeammate = state.seasonTeamChosen ? state.selectedTeammate : null;
state.raceLap = state.raceLap || 1;
state.racePositions = state.racePositions || drivers.map((driver, index) => ({ driver, position: index + 1, gap: index ? `+${(index * 0.842).toFixed(3)}s` : 'LEAD', tyre: index % 3 ? 'M' : 'S', tyreLaps: 18 - index % 5 }));
state.raceInfo = state.raceInfo || 'positions';

function raceTotalLaps(){return races[state.round-1]?.[3]||57;}

function liveRaceRows(){
	const sorted = [...state.racePositions].sort((a, b) => a.position - b.position);
	const metric = state.raceInfo === 'tyres' ? 'NEUM.' : state.raceInfo === 'laps' ? 'GOMAS' : 'GAP';
	return `<div class="race-leaderboard"><div class="table-row head"><span>POS</span><span>PILOTO / EQUIPO</span><span>${metric}</span><span>VUELTA</span></div>${sorted.map((entry, index) => { entry.position = index + 1; const isUser = entry.driver[0] === 'TU'; return `<div class="table-row ${isUser ? 'user-row' : ''} ${entry.retired ? 'retired-row' : ''}"><b class="pos">${entry.retired ? 'DNF' : String(index + 1).padStart(2, '0')}</b><span class="driver-name">${iconTeam(teamColor(entry.driver[1]))}${entry.driver[0]}<small>${entry.driver[1]}</small></span><span style="font-size:10px">${entry.retired ? 'ABANDONO' : state.raceInfo === 'tyres' ? entry.tyre : state.raceInfo === 'laps' ? `${entry.tyreLaps} L` : index ? `+${(index * 0.842).toFixed(3)}s` : 'LEAD'}</span><span class="muted">${entry.retired ? `L${entry.retiredLap}` : `${state.raceLap}/${raceTotalLaps()}`}</span></div>`}).join('')}</div>`;
}

function liveRaceMap(){
	const user = state.racePositions.find(entry => entry.driver[0] === 'TU');
	const percent = Math.min(92, 12 + state.raceLap * 1.4);
	return `<div class="mini-map"><span class="map-label">${races[state.round - 1]?.[1] || 'SAKHIR'} · VUELTA ${state.raceLap}/${raceTotalLaps()}</span><div class="track-line"><i></i></div><div class="map-dot user" style="left:${percent}%;top:${42 + (state.raceLap % 3) * 13}px"></div><div class="map-dot rival" style="left:${Math.max(16, percent - 12)}%;top:85px"></div><span class="map-position">TU P${user?.position || 5}</span></div>`;
}

function renderLiveRace(){
	const user=state.racePositions.find(entry=>entry.driver[0]==='TU');
	const sorted=[...state.racePositions].sort((a,b)=>a.position-b.position);
	const activeSorted=sorted.filter(entry=>!entry.retired);
	const leaderGap=activeSorted.length?activeSorted[0].gap:0;
	const race=races[state.round-1]||['00','Circuito','',57,0.1,24];
	const compoundNote = user && !user.retired ? (user.compounds && user.compounds.length>=2 ? 'Reglamento de neumáticos cumplido (2 compuestos)' : `Compuestos usados: ${(user.compounds||[user.tyre]).join(', ')} · debes usar 2 distintos`) : '';
	return `<div class="race-screen grid-screen"><div class="grid-layout">
		<div class="grid-sidebar">
			<div class="grid-sidebar-title">POSICIONES · ${state.raceGapMode==='interval'?'INTERVALO':'LÍDER'}</div>
			${sorted.map((entry,index)=>{entry.position=index+1;const isUser=entry.driver[0]==='TU';const activeIndex=activeSorted.indexOf(entry);let metric;if(entry.retired){metric='ABANDONO';}else if(state.raceInfo==='tyres'){metric=entry.tyre;}else if(state.raceInfo==='laps'){metric=`${entry.tyreLaps}L`;}else if(activeIndex===0){metric='LÍDER';}else if(state.raceGapMode==='interval'){metric='+'+(entry.gap-activeSorted[activeIndex-1].gap).toFixed(2)+'s';}else{metric='+'+(entry.gap-leaderGap).toFixed(2)+'s';}const clickable=!entry.retired&&activeIndex===0;return `<div class="grid-pos-row ${isUser?'user-row':''} ${entry.retired?'retired-row':''} ${clickable?'clickable':''}" ${clickable?'data-action="toggleGapMode"':''}><b>${entry.retired?'DNF':index+1}</b>${tyreDot(entry.tyre)}<span>${isUser?'TU':driverCode(entry.driver[0])}</span><small>${metric}</small></div>`;}).join('')}
		</div>
		<div class="grid-main">
			<div class="grid-header"><span>${flagFor(race[1])} ${race[1]}</span><button class="info-toggle" data-action="cycle">◉ ${state.raceInfo.toUpperCase()}</button></div>
			<div class="grid-driver"><strong>TU</strong><span>${state.scActive?`SAFETY CAR · ${state.scLapsRemaining||0}V`:`P${user?.position||'-'}`}</span></div>
			<div class="grid-track"><svg viewBox="0 0 300 160" class="track-svg"><path d="${circuitTrackPath()}" fill="none" stroke="#8a93a0" stroke-width="6"/></svg></div>
			<div class="grid-badges">
				<div class="grid-badge weather">${weatherLabel().icon}<span>${weatherLabel().text}</span></div>
				<div class="grid-badge position">${user?.position||'-'}<span>Posición</span></div>
				<div class="grid-badge laps">${state.raceLap}/${raceTotalLaps()}<span>Vuelta</span></div>
			</div>
			<div class="grid-fuel"><div class="fuel-gauge"><i style="width:${Math.max(0,Math.min(100,((user?.tyreLaps||0)/tyreMax(user?.tyre||'M'))*100))}%;background:${state.needsPit?'var(--red)':'var(--yellow)'}"></i></div><span>${tyreDot(user?.tyre||'M')} ${user?.tyre||'M'} · ${user?.tyreLaps||0} vueltas restantes</span></div>
			<p style="font-size:12px;color:#aeb3bb;margin:2px 0 4px">${state.needsPit?'NEUMÁTICOS AGOTADOS O REGLAMENTO DE COMPUESTOS: debes entrar en boxes.':state.scActive?`Safety Car en pista · quedan ${state.scLapsRemaining||0} vueltas de neutralización.`:'Las vueltas avanzan solas. Usa las acciones si quieres intervenir.'}</p>
			<p style="font-size:11px;color:#6f7883;margin:0 0 10px">${compoundNote}</p>
			<div class="action-row"><button class="primary-btn" data-action="lap">${state.needsPit?'BOXES OBLIGATORIOS':'AVANZAR VUELTA →'}</button><button class="primary-btn" data-action="pit">PARAR EN BOXES</button></div>
		</div>
	</div></div>`;
}

function advanceLiveLap(){
	if(state.raceLap >= raceTotalLaps()){ clearInterval(state.raceTimerId); recordRaceResult(); showToast(`Bandera a cuadros · P${state.raceResult.position} · +${state.raceResult.points} puntos`); state.racePhase = 'results'; render(); return; }
	const user = state.racePositions.find(entry => entry.driver[0] === 'TU');
	if(user && !user.retired){
		if(user.tyreLaps <= 0){ state.needsPit = true; showToast('Neumático agotado: debes entrar en boxes'); render(); return; }
		const lapsLeftNow = raceTotalLaps() - state.raceLap;
		const nearEndNow = lapsLeftNow <= Math.max(3, Math.round(raceTotalLaps() * 0.12));
		if(nearEndNow && rainCategory()==='dry' && user.compounds.length < 2 && !user.compoundPitDone){ state.needsPit = true; showToast('Reglamento: debes usar dos compuestos de neumático distintos. Entra a boxes.'); render(); return; }
	}
	state.raceLap++;
	const userPosBefore = user ? user.position : null;
	let newRetirements = 0;
	const lapsLeft = raceTotalLaps() - state.raceLap;
	const nearEnd = lapsLeft <= Math.max(3, Math.round(raceTotalLaps() * 0.12));
	if(state.raceWeather === 'lluvia'){
		state.rainPercent = Math.max(0, Math.min(100, (state.rainPercent || 0) + (Math.random() - 0.48) * 7));
	}
	const rainCat = rainCategory();
	state.racePositions.forEach((entry) => {
		if(entry.retired) return;
		if(!state.scActive){
			const retireChance = Math.max(0.0006, (100 - teamPace(entry.driver[1])) * 0.00028);
			if(Math.random() < retireChance){
				entry.retired = true;
				entry.retiredLap = state.raceLap;
				newRetirements++;
				showToast(entry.driver[0] === 'TU' ? `Abandonas la carrera (${entry.driver[1]})` : `Abandono: ${entry.driver[0]} (${entry.driver[1]})`);
				return;
			}
		}
		entry.tyreLaps--;
		if(entry.driver[0] !== 'TU'){
			const needsCompoundPit = nearEnd && rainCat === 'dry' && entry.compounds.length < 2 && !entry.compoundPitDone;
			const scOpportunity = state.scActive && !entry.pittedThisSC && Math.random() < 0.5 && (entry.tyreLaps < tyreMax(entry.tyre) * 0.7 || (rainCat === 'dry' && entry.compounds.length < 2));
			if(entry.tyreLaps <= 0 || needsCompoundPit || scOpportunity){
				let nextTyre;
				if(rainCat === 'wet'){
					nextTyre = 'W';
				} else if(rainCat === 'inter'){
					nextTyre = 'I';
				} else {
					const options = ['S','M','H'].filter(c => c !== entry.tyre);
					if(needsCompoundPit || (scOpportunity && entry.compounds.length < 2)){
						nextTyre = options.find(c => !entry.compounds.includes(c)) || options[Math.floor(Math.random() * options.length)];
						entry.compoundPitDone = true;
					} else {
						nextTyre = options[Math.floor(Math.random() * options.length)];
					}
				}
				entry.tyre = nextTyre;
				entry.tyreLaps = tyreLife(nextTyre);
				entry.pitStops = (entry.pitStops || 0) + 1;
				entry.gap += state.scActive ? 10 : 20;
				if(state.scActive) entry.pittedThisSC = true;
				if(!entry.compounds.includes(nextTyre)) entry.compounds.push(nextTyre);
			}
		}
		if(state.scActive){
			entry.gap = entry.gap * 0.55;
		} else {
			entry.gap = Math.max(0, entry.gap + (92 - ((entry.pace || 85) + compoundPaceModifier(entry))) * 0.015 + (Math.random() - 0.5) * 0.5);
		}
	});

	if(state.scActive){
		state.scLapsRemaining = (state.scLapsRemaining || 0) - 1;
		if(state.scLapsRemaining <= 0){ state.scActive = false; showToast('Safety Car retirado: carrera relanzada'); }
	}

	const active = state.racePositions.filter(entry => !entry.retired).sort((a, b) => a.gap - b.gap);
	const minGap = active.length ? active[0].gap : 0;
	active.forEach((entry, index) => entry.position = index + 1);
	const retired = state.racePositions.filter(entry => entry.retired);
	retired.forEach((entry, index) => { entry.position = active.length + index + 1; });

	if(newRetirements > 0){
		state.dnfSinceSafetyCar = (state.dnfSinceSafetyCar || 0) + newRetirements;
		state.dnfSinceRedFlag = (state.dnfSinceRedFlag || 0) + newRetirements;
		if(state.dnfSinceRedFlag >= (state.nextRedFlagThreshold || 5)){
			state.dnfSinceRedFlag = 0;
			state.nextRedFlagThreshold = 5 + Math.floor(Math.random() * 2);
			state.dnfSinceSafetyCar = 0;
			state.nextSCThreshold = 2 + Math.floor(Math.random() * 2);
			clearInterval(state.raceTimerId);
			state.startingGrid = active.map(entry => ({driver: entry.driver, gapSeconds: entry.gap - minGap, status: '', tyre: entry.tyre}));
			state.gridPosition = active.findIndex(entry => entry.driver[0] === 'TU') + 1;
			state.racePositions = [...active, ...retired];
			state.redFlag = true; state.scActive = false; state.needsPit = false;
			state.selectedTyre = rainCategory()==='wet'?'EXTREMA':rainCategory()==='inter'?'INTER':null; state.lightTimer = false; state.startReady = false;
			state.racePhase = 'grid';
			showToast('Bandera roja: demasiados abandonos. Elige neumático para el relanzamiento');
			render();
			return;
		}
		if(!state.scActive && state.dnfSinceSafetyCar >= (state.nextSCThreshold || 2)){
			state.dnfSinceSafetyCar = 0;
			state.nextSCThreshold = 2 + Math.floor(Math.random() * 2);
			state.scActive = true;
			state.scLapsRemaining = 3;
			state.racePositions.forEach(entry => { entry.pittedThisSC = false; });
			showToast('Safety Car desplegado: demasiados abandonos (3 vueltas) · paradas a 10s');
		}
	}

	state.racePositions = [...active, ...retired];
	const userAfter = active.find(entry => entry.driver[0] === 'TU');
	if(userAfter && userPosBefore != null){
		if(userAfter.position < userPosBefore) showToast(`¡Adelantamiento! Subes a P${userAfter.position}`);
		else if(userAfter.position > userPosBefore) showToast(`Te adelantan: bajas a P${userAfter.position}`);
	}
	if(state.raceLap >= raceTotalLaps()){ clearInterval(state.raceTimerId); recordRaceResult(); state.racePhase = 'results'; showToast(`Bandera a cuadros · P${state.raceResult.position} · +${state.raceResult.points} puntos`); }
	render();
}

function tyreLife(code){
	const ranges={S:[15,18],M:[21,25],H:[27,32],I:[18,24],W:[12,18]};
	const range=ranges[code]||ranges.M;
	return Math.floor(Math.random()*(range[1]-range[0]+1))+range[0];
}
function tyreMax(code){return code==='S'?18:code==='H'?32:code==='I'?24:code==='W'?18:25;}
function compoundPaceModifier(entry){
	const code = entry.tyre;
	const life = tyreMax(code) || 1;
	const wearFrac = Math.max(0, Math.min(1, (entry.tyreLaps || 0) / life));
	const cat = rainCategory();
	let mod = 0;
	if(code === 'S' || code === 'M' || code === 'H'){
		const dryBase = {S:3, M:1, H:0};
		const dryDegrade = {S:5, M:2.5, H:1};
		mod = (dryBase[code] || 0) - (1 - wearFrac) * (dryDegrade[code] || 0);
		if(cat === 'inter') mod -= 6;
		if(cat === 'wet') mod -= 12;
	} else if(code === 'I'){
		mod = cat === 'inter' ? 2 : cat === 'wet' ? -3 : -8;
	} else if(code === 'W'){
		mod = cat === 'wet' ? 2 : cat === 'inter' ? -2 : -10;
	}
	return mod;
}

function startLiveRace(){
	state.raceLap = 1;
	state.dnfSinceSafetyCar = 0;
	state.dnfSinceRedFlag = 0;
	state.nextSCThreshold = 2 + Math.floor(Math.random() * 2);
	state.nextRedFlagThreshold = 5 + Math.floor(Math.random() * 2);
	state.scLapsRemaining = 0;
	const playerTyre=state.selectedTyre === 'BLANDO' ? 'S' : state.selectedTyre === 'DURO' ? 'H' : state.selectedTyre === 'INTER' ? 'I' : state.selectedTyre === 'EXTREMA' ? 'W' : 'M';
	const chosenTeam=state.selectedTeam || 'McLaren';
	const chosenTeammate=state.selectedTeammate || (drivers.find(driver=>driver[1]===chosenTeam)?.[0] || 'IA');
	const gridDrivers=[...drivers].filter(driver=>driver[0]!==chosenTeammate).sort((a,b)=>(teamPace(b[1])-teamPace(a[1]))+(Math.random()-0.5)*5).slice(0,21);
	const paceRank=teams.slice().sort((a,b)=>Number(b[1])-Number(a[1])).findIndex(team=>team[0]===chosenTeam)+1;
	const playerPosition=Math.max(1, Math.min(22, paceRank + Math.floor(Math.random()*3)-1));
	const aiCat = rainCategory();
	const aiStartTyre = () => aiCat==='wet' ? 'W' : aiCat==='inter' ? 'I' : ['S','M','H'][Math.floor(Math.random()*3)];
	state.racePositions = [{driver:['TU',chosenTeam,'0'], position:playerPosition, gap:(playerPosition-1)*0.7, tyre:playerTyre, tyreLaps:tyreLife(playerTyre), pitStops:0, pace:teamPace(chosenTeam)+driverOverall('TU')/5, retired:false, compounds:[playerTyre], compoundPitDone:false}, ...gridDrivers.map((driver, index) => { const tyre=aiStartTyre(); const pos=index+1 >= playerPosition ? index+2 : index+1; return {driver, position:pos, gap:(pos-1)*0.7+Math.random()*0.3, tyre, tyreLaps:tyreLife(tyre), pitStops:0, pace:teamPace(driver[1])+driverOverall(driver[0])/5, retired:false, compounds:[tyre], compoundPitDone:false}; })];
	state.needsPit=false;
	state.racePhase = 'race'; state.scActive = false; state.redFlag = false; render();
	startRaceTicker();
}

function restartAfterRedFlag(){
	const player = state.racePositions.find(entry => entry.driver[0] === 'TU');
	if(player && !player.retired){
		const newTyre = state.selectedTyre === 'BLANDO' ? 'S' : state.selectedTyre === 'DURO' ? 'H' : state.selectedTyre === 'INTER' ? 'I' : state.selectedTyre === 'EXTREMA' ? 'W' : 'M';
		player.tyre = newTyre;
		player.tyreLaps = tyreLife(newTyre);
		if(!player.compounds.includes(newTyre)) player.compounds.push(newTyre);
		if(player.compounds.length >= 2) player.compoundPitDone = true;
	}
	state.racePositions.forEach(entry => { if(!entry.retired) entry.gap = 0; entry.pittedThisSC = false; });
	state.redFlag = false;
	state.needsPit = false;
	state.scActive = false;
	state.racePhase = 'race';
	render();
	startRaceTicker();
}

function startRaceTicker(){
	clearInterval(state.raceTimerId);
	state.raceTimerId = setInterval(() => {
		if(state.racePhase !== 'race'){ clearInterval(state.raceTimerId); return; }
		if(state.needsPit) return;
		advanceLiveLap();
	}, 4000);
}

function teamPace(team){const found=teams.find(item=>item[0]===team);return found?Number(found[1]):75;}
function pointsForPosition(position){return [25,18,15,12,10,8,6,4,2,1][position-1]||0;}
function recordRaceResult(){const finishPosition=state.racePositions.find(entry=>entry.driver[0]==='TU')?.position||22;const earned=pointsForPosition(finishPosition);const team=state.selectedTeam||'SIN EQUIPO';state.seasonPoints.driver+=earned;state.seasonPoints.constructor+=earned;state.raceResult={position:finishPosition,points:earned,team,round:state.round};state.racePoints=state.seasonPoints.driver;let playerRow=state.currentStandings.find(row=>row[0]==='TU');if(!playerRow){playerRow=['TU',team,'0'];state.currentStandings.push(playerRow);}playerRow[1]=team;playerRow[2]=String(state.seasonPoints.driver);const constructorRow=state.constructorStandings.find(row=>row[0]===team);if(constructorRow)constructorRow[1]=String(Number(constructorRow[1])+earned);state.completedResults.push({round:state.round,circuit:races[state.round-1]?.[1]||'Carrera',track:races[state.round-1]?.[2]||'',position:finishPosition,points:earned,team});}
function recordRaceResult(){if(state.raceResult?.round===state.round&&state.raceResult.pointsApplied)return;const finishers=[...state.racePositions].sort((a,b)=>a.position-b.position);const playerCar=finishers.find(entry=>entry.driver[0]==='TU');const finishPosition=playerCar?.position||22;const earned=pointsForPosition(finishPosition);const team=state.selectedTeam||playerCar?.driver[1]||'SIN EQUIPO';finishers.forEach((entry,index)=>{const points=entry.retired?0:pointsForPosition(index+1);const driverName=entry.driver[0]==='TU'?'TU':entry.driver[0];let driverRow=state.currentStandings.find(row=>row[0]===driverName);if(!driverRow){driverRow=[driverName,entry.driver[1], '0'];state.currentStandings.push(driverRow);}driverRow[1]=entry.driver[1];driverRow[2]=String(Number(driverRow[2])+points);let constructorRow=state.constructorStandings.find(row=>row[0]===entry.driver[1]);if(!constructorRow){constructorRow=[entry.driver[1],'0'];state.constructorStandings.push(constructorRow);}constructorRow[1]=String(Number(constructorRow[1])+points);});state.seasonPoints.driver+=earned;state.seasonPoints.constructor+=earned;const raceXp=5+(finishPosition===1?5:finishPosition===2?3:finishPosition===3?2:finishPosition<=5?1:0);const developmentPoint=(state.round%2===0?1:0)+(finishPosition<=3?1:0)+(finishPosition===1?2:0);state.xp=(state.xp||0)+raceXp;state.upgradePoints=(state.upgradePoints||0)+developmentPoint;const sponsorBase=180000+120000+90000;let sponsorBonus=0;if(finishPosition<=3)sponsorBonus+=350000;if(finishPosition===1)sponsorBonus+=500000;if(finishPosition<=5)sponsorBonus+=80000;const agentLevel=state.staff?.agent||1;const agentIncome=agentLevel<=5?500000:agentLevel<=10?1000000:agentLevel<=15?1500000:2000000;const raceIncome=sponsorBase+sponsorBonus+agentIncome;state.money=(state.money||0)+raceIncome;state.raceResult={position:finishPosition,points:earned,team,round:state.round,pointsApplied:true,xp:raceXp,development:developmentPoint,income:raceIncome};state.racePoints=state.seasonPoints.driver;state.completedResults.push({round:state.round,circuit:races[state.round-1]?.[1]||'Carrera',track:races[state.round-1]?.[2]||'',position:finishPosition,points:earned,team,xp:raceXp,development:developmentPoint,income:raceIncome});}

const originalQualiRender = renderQuali;
function formatLapTime(totalSeconds){
	const minutes = Math.floor(totalSeconds / 60);
	const seconds = (totalSeconds - minutes * 60).toFixed(3);
	return `${minutes}:${seconds.padStart(6, '0')}`;
}
renderQuali = function(){
	if(!state.gridPreview) return originalQualiRender();
	const baseTime = 86 + Math.random() * 6;
	const toSeconds = (t) => { const [m, s] = t.split(':'); return parseInt(m) * 60 + parseFloat(s); };
	const aiEntries = drivers.filter(driver => driver[0] !== state.selectedTeammate).map(driver => ({driver, pace: teamPace(driver[1]) + driverOverall(driver[0]) / 5 + (Math.random() - 0.5) * 8}));
	aiEntries.sort((a, b) => b.pace - a.pace);
	const maxPace = aiEntries[0].pace;
	const aiGrid = aiEntries.map((entry) => ({driver: entry.driver, time: formatLapTime(baseTime + (maxPace - entry.pace) * 0.045 + Math.random() * 0.12)}));
	const targetIndex = Math.max(0, Math.min(aiGrid.length, (state.qualiFinalPosition || 11) - 1));
	let playerTime;
	if(aiGrid.length === 0) playerTime = formatLapTime(baseTime);
	else if(targetIndex <= 0) playerTime = formatLapTime(toSeconds(aiGrid[0].time) - 0.08);
	else if(targetIndex >= aiGrid.length) playerTime = formatLapTime(toSeconds(aiGrid[aiGrid.length - 1].time) + 0.08);
	else playerTime = formatLapTime((toSeconds(aiGrid[targetIndex - 1].time) + toSeconds(aiGrid[targetIndex].time)) / 2);
	const combined = [...aiGrid];
	combined.splice(targetIndex, 0, {driver:['TU · '+(state.selectedTeam||'SIN EQUIPO'), state.selectedTeam||'SIN EQUIPO', '0'], time: playerTime});
	const grid = combined.map((entry, index) => ({driver: entry.driver, time: entry.time, status: index < 10 ? 'Q3' : index < 16 ? 'Q2' : 'Q1'}));
	const poleSeconds = toSeconds(grid[0].time);
	state.startingGrid = grid;
	state.gridPosition = grid.findIndex(entry => entry.driver[0].startsWith('TU')) + 1;
	return `<div class="race-screen"><div class="race-top"><span>R ${String(state.round).padStart(2,'0')} · ${races[state.round-1]?.[1]?.toUpperCase()||'SAKHIR'}</span><span>CLASIFICACIÓN FINAL</span></div><h1 class="race-title">PARRILLA <span style="color:var(--red)">COMPLETA.</span></h1><div class="mini-game"><div class="race-kicker"><span>22 POSICIONES · Q3 FINAL</span><b>TIEMPOS OFICIALES</b></div><div class="qualifying-list">${grid.slice(0,22).map((entry,index)=>`<div class="table-row ${entry.driver[0].startsWith('TU')?'user-row':''}"><b class="pos">P${index+1}</b><span class="driver-name">${iconTeam(teamColor(entry.driver[1]))}${entry.driver[0]}<small>${entry.driver[1]} · ${entry.status}</small></span><b style="text-align:right">${entry.time}</b><span class="muted">${index ? '+'+(toSeconds(entry.time)-poleSeconds).toFixed(3) : 'POLE'}</span></div>`).join('')}</div><button class="pedal" id="confirmGrid">CONFIRMAR PARRILLA Y ELEGIR NEUMÁTICOS</button></div></div>`;
};
const previousRaceRender = renderRace;
renderRace = function(){ return state.racePhase === 'race' ? renderLiveRace() : previousRaceRender(); };
const previousRaceAction = action;
action = function(type, button){
	if(type === 'start'){ if(state.seasonTeamChosen){ const rainChance=races[state.round-1]?.[4]??0.1; state.raceWeather=Math.random()<rainChance?'lluvia':'seco'; state.rainPercent = state.raceWeather==='lluvia' ? (15+Math.floor(Math.random()*40)) : 0; state.racePhase='quali'; state.qualiSector=0; state.qualiScores=[]; state.qualiFinalPosition=null; state.gridPreview=false; render(); return; } state.racePhase='teamSelect'; render(); return; }
	if(type === 'lap'){ advanceLiveLap(); return; }
	if(type === 'pit'){ state.racePhase='pit'; state.pitTyre=null; render(); setTimeout(bindPit, 30); return; }
	if(type === 'safety'){ state.scActive = !state.scActive; showToast(state.scActive ? 'Safety Car desplegado: pelotón agrupado' : 'Safety Car retirado: carrera lanzada'); render(); return; }
	if(type === 'redflag'){ state.redFlag = true; state.gridPreview = true; state.racePhase = 'grid'; showToast('Bandera roja: posiciones congeladas y nueva salida'); render(); return; }
	if(type === 'toggleGapMode'){ state.raceGapMode = state.raceGapMode === 'interval' ? 'leader' : 'interval'; render(); return; }
	return previousRaceAction(type, button);
};
function renderTeamSelect(){
	const selected=state.selectedTeam;
	const roster=selected?drivers.filter(driver=>driver[1]===selected):[];
	return `<div class="race-screen"><div class="race-top"><span>CONTRATO 2026</span><span>ELECCIÓN DE PILOTO</span></div><h1 class="race-title">ELIGE TU <span style="color:var(--red)">ESCUDERÍA.</span></h1><div class="mini-game"><div class="race-kicker"><span>11 EQUIPOS DISPONIBLES</span><b>${selected||'SELECCIONA UNO'}</b></div><div class="team-choice-grid">${teams.map(team=>{const s=teamCarStats[team[0]]||{};return `<button class="team-choice ${selected===team[0]?'selected':''}" data-team-choice="${team[0]}">${iconTeam(team[2])}<strong>${team[0]}</strong><small>Ritmo ${team[1]} · M${s.motor||'-'} A${s.aero||'-'} C${s.chassis||'-'} E${s.electronics||'-'}</small></button>`;}).join('')}</div></div>${selected?`<div class="mini-game"><div class="race-kicker"><span>COMPAÑERO DE EQUIPO IA</span><b>REEMPLAZAR A UN PILOTO</b></div><div class="teammate-choice">${roster.map(driver=>`<button class="team-choice ${state.selectedTeammate===driver[0]?'selected':''}" data-teammate-choice="${driver[0]}">${iconTeam(teamColor(selected))}<strong>${driver[0]}</strong><small>${driver[1]} · IA</small></button>`).join('')}</div><button class="pedal" id="confirmTeam">${state.selectedTeammate?'CONFIRMAR EQUIPO Y VOLVER':'ELIGE TU COMPAÑERO'}</button></div>`:''}</div>`;
}
const previousRaceRenderWithSelect=renderRace;
renderRace=function(){return state.racePhase==='teamSelect'?renderTeamSelect():previousRaceRenderWithSelect();};
const previousBind=bind;
bind=function(){
	previousBind();
	document.querySelectorAll('[data-team-choice]').forEach(button=>button.onclick=()=>{state.selectedTeam=button.dataset.teamChoice;state.selectedTeammate=null;render();});
	document.querySelectorAll('[data-teammate-choice]').forEach(button=>button.onclick=()=>{state.selectedTeammate=button.dataset.teammateChoice;render();});
	const confirm=document.querySelector('#confirmTeam');if(confirm)confirm.onclick=()=>{state.seasonTeamChosen=true;state.currentStandings=drivers.filter(driver=>driver[0]!==state.selectedTeammate).map(driver=>[driver[0],driver[1],'0']);state.currentStandings.push(['TU',state.selectedTeam,'0']);state.carStats={...(teamCarStats[state.selectedTeam]||{motor:83,aero:79,chassis:76,electronics:71})};state.racePhase=null;state.view='home';render();};
	document.querySelectorAll('[data-pit-tyre]').forEach(button=>button.onclick=()=>{state.pitTyre=button.dataset.pitTyre;render();});
};
const previousGridSetup = setupGrid;
setupGrid = function(){
	previousGridSetup();
	const startButton = document.querySelector('#startButton');
	if(startButton && state.startReady){ startButton.onclick = state.redFlag ? restartAfterRedFlag : startLiveRace; }
};
bindPit = function(){
	document.querySelectorAll('[data-pit-tyre]').forEach(button=>button.onclick=()=>{state.pitTyre=button.dataset.pitTyre;render();});
	const wheels=[...document.querySelectorAll('.wheel')];
	let done=0;
	wheels.forEach(wheel=>wheel.onclick=()=>{
		if(wheel.classList.contains('done')) return;
		if(!state.pitTyre){showToast('Elige BLANDO, MEDIO o DURO antes de cambiar ruedas');return;}
		wheel.classList.add('done'); done++;
		if(done===4){
			const user=state.racePositions.find(entry=>entry.driver[0]==='TU');
			if(user){user.tyre=state.pitTyre;user.tyreLaps=tyreLife(user.tyre);user.pitStops=(user.pitStops||0)+1;user.gap=(user.gap||0)+(state.scActive?10:20);if(state.scActive)user.pittedThisSC=true;if(!user.compounds)user.compounds=[];if(!user.compounds.includes(user.tyre))user.compounds.push(user.tyre);if(user.compounds.length>=2)user.compoundPitDone=true;}
			state.needsPit=false;
			showToast('Parada completada · neumático nuevo');
			setTimeout(()=>{state.racePhase='race';render();startRaceTicker();},500);
		}
	});
};
renderPit=function(){const choices=[['S','BLANDO','15-18'],['M','MEDIO','21-25'],['H','DURO','27-32'],['I','INTER','lluvia'],['W','EXTREMO','lluvia']];return `<div class="race-screen"><div class="race-top"><span>R ${String(state.round).padStart(2,'0')} · BOXES</span><span>PARADA ${state.racePositions.find(entry=>entry.driver[0]==='TU')?.pitStops||0}</span></div><h1 class="race-title">ELIGE <span style="color:var(--red)">NEUMÁTICO.</span></h1><div class="mini-game"><div class="race-kicker"><span>COMPUESTO NUEVO</span><b>${state.pitTyre||'OBLIGATORIO'}</b></div><div class="tyre-options">${choices.map(choice=>`<button class="tyre ${state.pitTyre===choice[0]?'selected':''}" data-pit-tyre="${choice[0]}"><b>${choice[0]}</b><br>${choice[1]}<small>${choice[2]} vueltas</small></button>`).join('')}</div><p class="muted" style="color:#aeb3bb">Elige la goma y completa el cambio de las cuatro ruedas.</p><div class="pit-car"><div class="wheels"><i class="wheel"></i><i class="wheel"></i><i class="wheel"></i><i class="wheel"></i></div></div></div></div>`;};
function renderRaceResults(){
	recordRaceResult();
	const result=state.raceResult||{position:22,points:0,team:state.selectedTeam||'SIN EQUIPO',round:state.round};
	const finishers=[...state.racePositions].sort((a,b)=>a.position-b.position);
	return `<div class="race-screen"><div class="race-top"><span>R ${String(result.round).padStart(2,'0')} · RESULTADO FINAL</span><span>BANDERA A CUADROS</span></div><h1 class="race-title">CARRERA <span style="color:var(--green)">TERMINADA.</span></h1><div class="mini-game"><div class="race-kicker"><span>${result.team}</span><b>P${result.position} · +${result.points} PUNTOS</b></div><div class="result-hero"><strong>P${result.position}</strong><span>Resultado de tu piloto</span><b>${result.points} pts</b></div>${result.income?`<p style="font-size:12px;color:#aeb3bb">Ingresos de la carrera: <b style="color:var(--green)">€${(result.income/1000000).toFixed(2)}M</b> (patrocinadores + agente)</p>`:''}<div class="section-head"><h2>CLASIFICACIÓN DE CARRERA</h2><span class="muted">22 PILOTOS</span></div><div class="qualifying-list">${finishers.map((entry,index)=>`<div class="table-row ${entry.driver[0]==='TU'?'user-row':''} ${entry.retired?'retired-row':''}"><b class="pos">${entry.retired?'DNF':'P'+(index+1)}</b><span class="driver-name">${iconTeam(entry.driver[0]==='TU'?'red':teamColor(entry.driver[1]))}${entry.driver[0]}<small>${entry.driver[1]}</small></span><b style="text-align:right">${entry.retired?0:pointsForPosition(index+1)} pts</b><span class="muted">${entry.retired?'ABANDONO':entry.tyre}</span></div>`).join('')}</div><button class="pedal" id="continueResults">CONTINUAR A HOME</button></div></div>`;
}
function renderConstructorStats(){const ordered=[...state.constructorStandings].sort((a,b)=>Number(b[1])-Number(a[1]));return `<div class="table championship-table"><div class="table-row head"><span>POS</span><span>COLOR</span><span>CONSTRUCTOR</span><span>COCHE</span><span>PUNTOS</span></div>${ordered.map((row,index)=>`<div class="table-row"><b class="pos">${String(index+1).padStart(2,'0')}</b><span>${iconTeam(teamColor(row[0]))}</span><span class="driver-name">${row[0]}<small>Constructor</small></span><span>${carThumb(row[0])}</span><b class="points">${row[1]} pts</b></div>`).join('')}</div>`;}
const finalRaceRender=renderRace;
renderRace=function(){if(state.racePhase==='results')return renderRaceResults();return finalRaceRender();};
const finalTeamRender=renderTeam;
renderTeam=function(){
	const team=state.selectedTeam||'SIN EQUIPO';
	if(state.teamTab==='car'){
		const items=[['motor','MOTOR','Potencia en recta'],['aero','AERODINÁMICA','Carga y eficiencia'],['chassis','CHASIS','Equilibrio en curva'],['electronics','ELECTRÓNICA','Gestión de energía']];
		const average=Math.round(Object.values(state.carStats).reduce((sum,value)=>sum+value,0)/4);
		return `<div class="content"><div class="eyebrow">${team} · OPERACIONES</div><h1 class="page-title">TEAM <span>HQ</span></h1><div class="panel" style="background:var(--ink);color:white;margin-bottom:18px"><div class="race-kicker"><span>${team} / DESARROLLO</span><b>RITMO ${teamPace(team)}</b></div><div class="race-name" style="margin-top:18px">BUILD<br><span>THE EDGE.</span></div><div class="race-meta"><span>◉ MORAL ${state.moral}%</span><span>¤ ${(state.money/1000000).toFixed(1)}M</span></div></div><div class="tabs"><button class="tab active" data-team="car">CAR</button><button class="tab" data-team="staff">STAFF</button><button class="tab" data-team="driver">DRIVER</button></div><div class="section-head"><h2>${team} / DESARROLLO</h2><span class="muted">MEDIA ${average} · ${state.upgradePoints} PUNTOS</span></div><div class="panel">${items.map(item=>`<div class="car-card"><div><strong>${item[1]}</strong><small>${item[2]}</small><div class="bar"><i style="width:${state.carStats[item[0]]}%"></i></div></div><div><div class="level">${state.carStats[item[0]]}</div><span class="upgrade" data-action="upgrade" data-upgrade="${item[0]}">${state.upgradePoints?'+1 · MEJORAR':'SIN PUNTOS'}</span></div></div>`).join('')}</div></div>`;
	}
	if(state.teamTab==='driver'){
		const attributes=[['quali','CLASIFICACIÓN'],['race','CARRERA'],['tyres','DESGASTE'],['overtake','ADELANTAR'],['defend','DEFENDER']];
		const average=Math.round(Object.values(state.driverStats).reduce((sum,value)=>sum+value,0)/attributes.length);
		return `<div class="content"><div class="eyebrow">${team} · PILOTO</div><h1 class="page-title">DRIVER <span>PROFILE</span></h1><div class="tabs"><button class="tab" data-team="car">CAR</button><button class="tab" data-team="staff">STAFF</button><button class="tab active" data-team="driver">DRIVER</button></div><div class="panel"><div class="section-head" style="margin-top:0"><h2>MEDIA DEL PILOTO</h2><strong class="level" style="color:var(--red)">${average} / 100</strong></div><p style="font-size:12px;color:#aeb3bb;margin:0 0 10px">XP disponible: <b style="color:#fff">${state.xp||0}</b></p>${attributes.map(attribute=>`<div class="car-card"><div><strong>${attribute[1]}</strong><small>Mejora disponible con XP</small><div class="bar"><i style="width:${state.driverStats[attribute[0]]}%"></i></div></div><div><div class="level">${state.driverStats[attribute[0]]}</div><span class="upgrade" data-action="driver" data-driver="${attribute[0]}" style="${(state.xp||0)<5?'opacity:.4':''}">+1 · 5 XP</span></div></div>`).join('')}</div></div>`;
	}
	return finalTeamRender().replaceAll('APEX GP',team);
};
const finalSeasonRender=renderSeason;
renderSeason=function(){
	const tabs=[['calendar','CALENDARIO'],['teams','RITMO EQUIPOS'],['drivers','RITMO PILOTOS']];
	let body='';
	if(state.seasonTab==='calendar')body=`<div class="section-head"><h2>CALENDARIO</h2><span class="muted">${state.round}/24 COMPLETADAS</span></div><div class="calendar-grid">${races.map((race,index)=>`<div class="calendar-card ${index===state.round-1?'current':''}"><b>${race[0]}</b><div><strong>${race[1]}</strong><small>${race[2]} · ${index<state.round?'FINALIZADA':index===state.round-1?'SIGUIENTE':'PENDIENTE'}</small></div><span class="calendar-flag flag-emoji">${flagFor(race[1])}</span></div>`).join('')}</div>`;
	if(state.seasonTab==='teams'){const ordered=[...teams].sort((a,b)=>Number(b[1])-Number(a[1]));body=`<div class="section-head"><h2>RITMO DE EQUIPOS</h2><span class="muted">MEDIA DEL COCHE</span></div><div class="panel">${ordered.map((team,index)=>`<div class="rhythm"><strong>${index+1}</strong><span class="stats-team-name">${iconTeam(team[2])}${team[0]}</span><div class="bar"><i style="width:${team[1]}%"></i></div><b>${team[1]}</b></div>`).join('')}</div>`;}
	if(state.seasonTab==='drivers'){const ordered=[...drivers].filter(driver=>driver[0]!==state.selectedTeammate).sort((a,b)=>driverOverall(b[0])-driverOverall(a[0]));body=`<div class="section-head"><h2>RITMO DE PILOTOS</h2><span class="muted">MEDIA DEL PILOTO</span></div><div class="panel">${ordered.map((driver,index)=>`<div class="rhythm"><strong>${index+1}</strong><span class="stats-team-name">${iconTeam(teamColor(driver[1]))}${driver[0]}</span><div class="bar"><i style="width:${driverOverall(driver[0])}%"></i></div><b>${driverOverall(driver[0])}</b></div>`).join('')}</div>`;}
	return `<div class="content"><div class="eyebrow">CAMPEONATO FIA · 2026</div><h1 class="page-title">SEASON <span>CONTROL</span></h1><div class="tabs">${tabs.map(tab=>`<button class="tab ${state.seasonTab===tab[0]?'active':''}" data-season="${tab[0]}">${tab[1]}</button>`).join('')}</div>${body}</div>`;
};
const finalStatsRender=renderStats;
renderStats=function(){
	if(state.statsTab==='results'){
		const rows=state.completedResults.length?state.completedResults.map(result=>`<div class="car-card"><div><strong>R${String(result.round).padStart(2,'0')} · ${result.circuit}</strong><small>${result.track} · ${result.team}</small></div><b class="result-position">P${result.position} · ${result.points} pts</b></div>`).join(''):'<div class="empty-results"><strong>NINGUNA CARRERA</strong><small>Completa tu primer Gran Premio para ver aquí tus resultados.</small></div>';
		return `<div class="content"><div class="eyebrow">DATOS EN TIEMPO REAL</div><h1 class="page-title">ESTADÍSTI<span>CAS</span></h1><div class="tabs"><button class="tab" data-stats="drivers">PILOTOS</button><button class="tab" data-stats="constructors">CONSTRUCTORES</button><button class="tab active" data-stats="results">RESULTADOS</button></div><div class="section-head"><h2>RESULTADOS DE TEMPORADA</h2><span class="muted">${state.completedResults.length} CARRERAS</span></div><div class="panel">${rows}</div></div>`;
	}
	if(state.statsTab==='drivers'){
		return `<div class="content"><div class="eyebrow">DATOS EN TIEMPO REAL</div><h1 class="page-title">ESTADÍSTI<span>CAS</span></h1><div class="tabs"><button class="tab active" data-stats="drivers">PILOTOS</button><button class="tab" data-stats="constructors">CONSTRUCTORES</button><button class="tab" data-stats="results">RESULTADOS</button></div><div class="section-head"><h2>CAMPEONATO DE PILOTOS</h2><span class="muted">PUNTOS ACTUALIZADOS</span></div>${standings(state.currentStandings)}</div>`;
	}
	if(state.statsTab!=='constructors')return finalStatsRender();
	return `<div class="content"><div class="eyebrow">DATOS EN TIEMPO REAL</div><h1 class="page-title">ESTADÍSTI<span>CAS</span></h1><div class="tabs"><button class="tab" data-stats="drivers">PILOTOS</button><button class="tab active" data-stats="constructors">CONSTRUCTORES</button><button class="tab" data-stats="results">RESULTADOS</button></div><div class="section-head"><h2>CAMPEONATO DE CONSTRUCTORES</h2><span class="muted">TODO EMPIEZA EN 0</span></div>${renderConstructorStats()}</div>`;
};
const finalBind=bind;
bind=function(){
	finalBind();
	document.querySelectorAll('[data-season]').forEach(button=>button.onclick=()=>{state.seasonTab=button.dataset.season;render();});
	const continueResults=document.querySelector('#continueResults');
	if(continueResults)continueResults.onclick=()=>{state.round=Math.min(24,state.round+1);state.racePhase=null;state.raceResult=null;state.view='home';render();};
	if(state.racePhase==='pit')setTimeout(bindPit,0);
};
const originalHomeRender=renderHome;
renderHome=function(){
	const next=races[state.round-1]||['FIN','Final de temporada',''];
	const team=state.selectedTeam||'SIN EQUIPO';
	const points=state.racePoints||0;
	return `<div class="content"><div class="eyebrow">CAMPAÑA ACTIVA · 2026</div><h1 class="page-title">TU CARRERA.<br><span>TU RITMO.</span></h1><div class="hero-grid"><section class="panel next-race"><div class="race-kicker"><span>PRÓXIMA CARRERA</span><b>${next[0]} / 24</b></div><div class="race-name">${next[1].toUpperCase()}<br><span>GRAND PRIX</span></div><div class="race-meta"><span>${team}</span><span>◎ ${next[3]||57} vueltas</span></div><button class="primary-btn" data-action="start">${state.seasonTeamChosen?'PREPARAR FIN DE SEMANA →':'ELEGIR EQUIPO Y COMENZAR →'}</button></section><section class="panel"><div class="stat-tile"><div><small>Equipo</small><strong style="font-size:22px">${team}</strong></div></div><div class="stat-tile"><div><small>Puntos de temporada</small><strong>${points}</strong></div></div><div class="stat-tile"><div><small>XP de piloto</small><strong>${state.xp||0}</strong></div></div></section></div><div class="section-head"><h2>MUNDIAL DE PILOTOS</h2><span class="muted">TODO EMPIEZA EN 0</span></div>${standings(state.currentStandings)}</div>`;
};
const originalTeamRender=renderTeam;
renderTeam=function(){return originalTeamRender().replaceAll('APEX GP',''+(state.selectedTeam||'SIN EQUIPO'));};
render();
}
const state = { view:'home', round:1, upgradePoints:0, xp:0, money:5000000, moral:82, teamTab:'car', seasonTab:'calendar', statsTab:'drivers', racePhase:null, selectedTyre:null, lightTimer:false, qualiSector:0, qualiScores:[], gridPreview:false, startReady:false, raceInfo:'positions', scActive:false, redFlag:false, carStats:{motor:83,aero:79,chassis:76,electronics:71}, driverStats:{quali:70,race:70,tyres:70,overtake:70,defend:70}, staff:{agent:1,psychologist:1,trainer:1}, currentStandings:[], constructorStandings:[], completedResults:[], seasonPoints:{driver:0,constructor:0} };
const app = document.querySelector('#app');
const toast = document.querySelector('#toast');
const races = [['01','Australia','Albert Park',58,0.25,22],['02','China','Shanghai',56,0.35,18],['03','Japón','Suzuka',53,0.45,16],['04','Bahréin','Sakhir',57,0.01,32],['05','Arabia Saudí','Jeddah',57,0.01,33],['06','Miami','Miami',57,0.35,30],['07','Canadá','Gilles Villeneuve',70,0.40,22],['08','Mónaco','Monte Carlo',78,0.30,24],['09','España','Barcelona',66,0.15,27],['10','Austria','Red Bull Ring',71,0.35,24],['11','Gran Bretaña','Silverstone',52,0.30,21],['12','Bélgica','Spa',44,0.45,20],['13','Hungría','Hungaroring',70,0.25,28],['14','Países Bajos','Zandvoort',72,0.35,21],['15','Italia','Monza',53,0.20,26],['16','España','Madring',57,0.10,28],['17','Azerbaiyán','Bakú',51,0.05,25],['18','Singapur','Marina Bay',62,0.55,30],['19','Estados Unidos','Austin',56,0.25,24],['20','México','Hermanos Rodríguez',71,0.30,23],['21','Brasil','Interlagos',71,0.50,24],['22','Las Vegas','Las Vegas',50,0.05,14],['23','Qatar','Lusail',57,0.01,26],['24','Abu Dhabi','Yas Marina',58,0.01,28]];
setTimeout(installLiveRaceOverride, 0);
const teams = [['McLaren','92','orange'],['Ferrari','90','red'],['Red Bull Racing','88','blue'],['Mercedes','93','black'],['Aston Martin','81','green'],['Alpine','85','alpine'],['Haas','83','white'],['Williams','82','navy'],['RB Formula 1 Team','83','rb'],['Audi','83','silver'],['Cadillac','80','cadillac']];
const teamCarStats = {
	'Mercedes': {motor:96, aero:94, chassis:92, electronics:90},
	'McLaren': {motor:93, aero:95, chassis:91, electronics:89},
	'Ferrari': {motor:91, aero:92, chassis:90, electronics:87},
	'Red Bull Racing': {motor:94, aero:90, chassis:87, electronics:81},
	'Alpine': {motor:86, aero:87, chassis:84, electronics:83},
	'Haas': {motor:84, aero:82, chassis:83, electronics:83},
	'RB Formula 1 Team': {motor:87, aero:82, chassis:81, electronics:82},
	'Audi': {motor:85, aero:83, chassis:82, electronics:82},
	'Williams': {motor:84, aero:81, chassis:82, electronics:81},
	'Aston Martin': {motor:80, aero:83, chassis:82, electronics:79},
	'Cadillac': {motor:81, aero:80, chassis:79, electronics:80}
};
const drivers = [['L. Norris','McLaren','118'],['O. Piastri','McLaren','69'],['C. Leclerc','Ferrari','104'],['L. Hamilton','Ferrari','63'],['M. Verstappen','Red Bull Racing','96'],['I. Hadjar','Red Bull Racing','31'],['G. Russell','Mercedes','88'],['A. Antonelli','Mercedes','49'],['F. Alonso','Aston Martin','72'],['L. Stroll','Aston Martin','22'],['P. Gasly','Alpine','42'],['F. Colapinto','Alpine','18'],['E. Ocon','Haas','37'],['O. Bearman','Haas','16'],['A. Albon','Williams','54'],['C. Sainz','Williams','34'],['A. Lindblad','RB Formula 1 Team','29'],['L. Lawson','RB Formula 1 Team','20'],['N. Hulkenberg','Audi','27'],['G. Bortoleto','Audi','12'],['S. Perez','Cadillac','15'],['V. Bottas','Cadillac','8']];
const aiOverall = {'M. Verstappen':95,'L. Norris':94,'G. Russell':90,'C. Leclerc':92,'L. Hamilton':88,'O. Piastri':90,'F. Alonso':93,'N. Hulkenberg':86,'P. Gasly':86,'C. Sainz':89,'A. Albon':84,'E. Ocon':83,'A. Antonelli':89,'I. Hadjar':83,'L. Lawson':80,'O. Bearman':82,'F. Colapinto':80,'G. Bortoleto':81,'A. Lindblad':77,'L. Stroll':79,'V. Bottas':83,'S. Perez':84};
function driverOverall(name){return name==='TU'?Math.round(Object.values(state.driverStats).reduce((sum,value)=>sum+value,0)/5):(aiOverall[name]||80)}
function iconTeam(color='red'){return `<i class="team-tag ${color}"></i>`}
setTimeout(installLiveRaceOverride, 0);
function standings(rows=state.currentStandings){return `<div class="table"><div class="table-row head"><span>POS</span><span>PILOTO</span><span>PUNTOS</span><span></span></div>${rows.map((d,i)=>`<div class="table-row"><b class="pos">${String(i+1).padStart(2,'0')}</b><span class="driver-name">${iconTeam(i===1?'red':i===2?'blue':i===3?'black':i===4?'green':'orange')}${d[0]}<small>${d[1]}</small></span><b class="points">${d[2]}</b><span class="muted">›</span></div>`).join('')}</div>`}
function render(){document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===state.view)); if(state.racePhase){app.innerHTML=renderRace(); return} app.innerHTML=state.view==='home'?renderHome():state.view==='season'?renderSeason():state.view==='stats'?renderStats():renderTeam(); bind();}
function renderHome(){const next=races[state.round-1]||['FIN','Final de temporada','']; return `<div class="content"><div class="mode-switch"><button class="${state.mode==='current'?'active':''}" data-mode="current">TEMPORADA 2026</button><button class="${state.mode==='history'?'active':''}" data-mode="history">ERA 2014 → 2026</button></div><div class="eyebrow">${state.mode==='history'?'MODO HISTORIA · 13 TEMPORADAS':'CAMPAÑA ACTIVA · 2026'}</div><h1 class="page-title">TU CARRERA.<br><span>TU RITMO.</span></h1><div class="hero-grid"><section class="panel next-race"><div class="race-kicker"><span>PRÓXIMA CARRERA</span><b>${next[0]} / 24</b></div><div class="race-name">${next[1].toUpperCase()}<br><span>GRAND PRIX</span></div><div class="race-meta"><span>◎ ${next[3]||57} vueltas</span></div><button class="primary-btn" data-action="start">PREPARAR FIN DE SEMANA →</button></section><section class="panel"><div class="stat-tile"><div><small>Puntos</small><strong>72</strong></div><span class="muted">+18</span></div><div class="stat-tile"><div><small>Reputación</small><strong>68%</strong></div><span>+4%</span></div></section></div><div class="section-head"><h2>MUNDIAL DE PILOTOS</h2><span class="muted">TOP 5 · 2026</span></div>${standings()}</div>`}
function renderSeason(){return `<div class="content"><div class="eyebrow">CAMPEONATO FIA · 2026</div><h1 class="page-title">SEASON <span>CONTROL</span></h1><div class="section-head"><h2>CALENDARIO</h2><span class="muted">${state.round}/24 COMPLETADAS</span></div><div class="calendar-grid">${races.map((r,i)=>`<div class="calendar-card ${i===state.round-1?'current':''}"><b>${r[0]}</b><div><strong>${r[1]}</strong><small>${r[2]} · ${i<state.round?'FINALIZADA':i===state.round-1?'SIGUIENTE':'PENDIENTE'}</small></div></div>`).join('')}</div><div class="section-head"><h2>RITMO DE EQUIPOS</h2><span class="muted">MEDIA DEL COCHE</span></div><div class="panel">${teams.map((t,i)=>`<div class="rhythm"><strong>${i+1}</strong><span style="width:105px;font-size:12px;font-weight:700">${iconTeam(t[2])}${t[0]}</span><div class="bar"><i style="width:${t[1]}%"></i></div><b>${t[1]}</b></div>`).join('')}</div></div>`}
function renderStats(){return `<div class="content"><div class="eyebrow">DATOS EN TIEMPO REAL</div><h1 class="page-title">ESTADÍSTI<span>CAS</span></h1><div class="tabs"><button class="tab active">PILOTOS</button><button class="tab">CONSTRUCTORES</button><button class="tab">RESULTADOS</button></div><div class="section-head"><h2>CAMPEONATO DE PILOTOS</h2><span class="muted">SELECCIONA PARA VER DETALLES</span></div>${standings(drivers)}<div class="section-head"><h2>CONSTRUCTORES</h2></div><div class="panel">${teams.slice(0,5).map((t,i)=>`<div class="rhythm"><strong>${i+1}</strong><span style="width:125px;font-size:12px;font-weight:700">${t[0]}</span><div class="bar"><i style="width:${t[1]}%"></i></div><b>${Number(t[1])*2}</b></div>`).join('')}</div></div>`}
function renderTeam(){return `<div class="content"><div class="eyebrow">APEX GP · OPERACIONES</div><h1 class="page-title">TEAM <span>HQ</span></h1><div class="panel" style="background:var(--ink);color:white;margin-bottom:18px"><div class="race-kicker"><span>APEX GP / APX-26</span><b>RANK 05</b></div><div class="race-name" style="margin-top:18px">BUILD<br><span>THE EDGE.</span></div><div class="race-meta"><span>◉ MORAL ${state.moral}%</span><span>¤ ${(state.money/1000000).toFixed(1)}M</span></div></div><div class="tabs"><button class="tab ${state.teamTab==='car'?'active':''}" data-team="car">CAR</button><button class="tab ${state.teamTab==='staff'?'active':''}" data-team="staff">STAFF</button><button class="tab ${state.teamTab==='driver'?'active':''}" data-team="driver">DRIVER</button></div>${state.teamTab==='car'?renderCar():state.teamTab==='staff'?renderStaff():renderDriver()}</div>`}
function renderCar(){const items=[['MOTOR','Potencia en recta',83],['AERODINÁMICA','Carga y eficiencia',79],['CHASIS','Equilibrio en curva',76],['ELECTRÓNICA','Gestión de energía',71]];return `<div class="section-head"><h2>APX-26 / DESARROLLO</h2><span class="muted">${state.upgradePoints} PUNTOS</span></div><div class="panel">${items.map(x=>`<div class="car-card"><div><strong>${x[0]}</strong><small>${x[1]}</small><div class="bar"><i style="width:${x[2]}%"></i></div></div><div><div class="level">${x[2]}</div><span class="upgrade" data-action="upgrade">+1 · ${state.upgradePoints?'MEJORAR':'SIN PUNTOS'}</span></div></div>`).join('')}</div>`}
function renderStaff(){return `<div class="section-head"><h2>STAFF Y CONTRATOS</h2><span class="muted">TEMPORADA 2026</span></div><div class="staff-grid"><div class="staff-card"><div class="staff-icon">⌁</div><strong>AGENTE</strong><p>Negocia contratos y objetivos. Tu contrato actual aporta €1.2M por carrera.</p><button class="ghost-btn" data-action="toast">MEJORAR · €4M</button></div><div class="staff-card"><div class="staff-icon">◎</div><strong>PSICÓLOGO</strong><p>Moral actual ${state.moral}%. Una moral alta mejora tu rendimiento.</p><button class="ghost-btn" data-action="morale">CUIDAR MORAL</button></div><div class="staff-card"><div class="staff-icon">↗</div><strong>ENTRENADOR</strong><p>Sube tus atributos de piloto hasta el máximo de 100.</p><button class="ghost-btn" data-action="toast">ENTRENAR · €2M</button></div></div><div class="section-head"><h2>PATROCINADORES</h2><span class="muted">3 / 3 ACTIVOS</span></div><div class="panel">${[['VOLT ENERGY','€180K / carrera','Podio: +€350K'],['NOVA TECH','€120K / carrera','P1: +€500K'],['APEX WEAR','€90K / carrera','Top 5: +€80K']].map(x=>`<div class="car-card"><div><strong>${x[0]}</strong><small>${x[1]} · ${x[2]}</small><div class="bar"><i style="width:82%"></i></div></div><b style="color:var(--green)">ACTIVO</b></div>`).join('')}</div>`}
function renderDriver(){const attrs=[['CLASIFICACIÓN',74],['CARRERA',72],['DESGASTE',70],['ADELANTAR',69],['DEFENDER',68]];return `<div class="section-head"><h2>PERFIL DE PILOTO</h2><span class="muted">MEDIA <b style="color:var(--red);font-size:18px">70</b> / 100</span></div><div class="panel">${attrs.map(x=>`<div class="car-card"><div><strong>${x[0]}</strong><small>Potencial de mejora disponible</small><div class="bar"><i style="width:${x[1]}%"></i></div></div><div><div class="level">${x[1]}</div><span class="upgrade" data-action="driver">+1 · 5 XP</span></div></div>`).join('')}</div><div class="section-head"><h2>LOGROS DE TEMPORADA</h2></div><div class="action-row"><span class="round-pill" style="background:var(--green);color:var(--ink)">◉ PRIMER PODIO</span><span class="round-pill" style="background:var(--yellow);color:var(--ink)">◫ 3 CLASIFICACIONES</span></div>`}
function renderRace(){if(state.racePhase==='quali')return `<div class="race-screen"><div class="race-top"><span>R 01 · SAKHIR</span><span>CLASIFICACIÓN</span></div><h1 class="race-title">ENCUENTRA <span style="color:var(--red)">LA VENTANA.</span></h1><div class="mini-game"><div class="race-kicker"><span>SECTOR 2 · 01:07.491</span><b id="qualStatus">LISTO</b></div><p class="muted" style="color:#aeb3bb">Pulsa cuando el indicador se ilumine para clavar tu vuelta.</p><div class="sector-box"><div class="sector-light" id="sectorLight"></div></div><button class="pedal" id="qualButton">LANZAR VUELTA</button></div><div class="mini-game"><div class="race-kicker"><span>PARRILLA PROVISIONAL</span><b>5 / 20</b></div><div class="race-title" style="font-size:26px">P05 <span style="color:var(--red)">+0.472</span></div><div class="muted" style="color:#aeb3bb">Ritmo del coche: 87 · Tu mejor sector: pendiente</div></div></div>`; if(state.racePhase==='grid')return `<div class="race-screen"><div class="race-top"><span>R 01 · SAKHIR</span><span>SALIDA</span></div><h1 class="race-title">ELIGE TU <span style="color:var(--red)">ESTRATEGIA.</span></h1><div class="mini-game"><div class="race-kicker"><span>NEUMÁTICOS</span><b>SET 01 / 13</b></div><div class="tyre-options">${[['S','BLANDO'],['M','MEDIO'],['H','DURO'],['I','INTER'],['W','EXTREMA']].map(t=>`<button class="tyre ${state.selectedTyre===t[1]?'selected':''}" data-tyre="${t[1]}"><b>${t[0]}</b><br>${t[1]}</button>`).join('')}</div></div><div class="mini-game" style="text-align:center"><div class="race-kicker"><span>SEMAFORO DE SALIDA</span><b id="startStatus">ESPERANDO</b></div><div class="lights">${[1,2,3,4,5].map(i=>`<i class="light ${state.lightTimer?'on':''}"></i>`).join('')}</div><button class="pedal" id="startButton">${state.selectedTyre?'PULSA AL APAGARSE':'ELIGE NEUMÁTICO'}</button></div></div>`;return `<div class="race-screen"><div class="race-top"><span>R 01 · SAKHIR · VUELTA 18 / 57</span><button class="info-toggle" data-action="cycle">◉ CLASIFICACIÓN</button></div><h1 class="race-title">P05 <span style="color:var(--green)">+8 PUNTOS</span></h1><div class="race-layout"><div><div class="mini-game"><div class="race-kicker"><span>ESTADO DE CARRERA</span><b style="color:var(--green)">EN PISTA</b></div><p style="font-size:14px">Tu ritmo es competitivo. El neumático medio aguanta <b>24 vueltas</b>.</p><div class="bar"><i style="width:61%;background:var(--yellow)"></i></div><p class="muted" style="color:#aeb3bb">Desgaste del set · 61% restante</p><div class="action-row"><button class="primary-btn" data-action="pit">PARAR EN BOXES</button><button class="ghost-btn" style="color:#fff;border-color:#59636e" data-action="incident">SIMULAR VUELTA</button></div></div><div class="mini-game"><div class="race-kicker"><span>CONTROL DE CARRERA</span><b>◉ ${state.racePhase==='race2'?'BANDERA ROJA':'SAFETY CAR'}</b></div><p style="color:#aeb3bb;font-size:12px">${state.racePhase==='race2'?'La carrera se reinicia con las posiciones actuales.':'Todos los coches agrupados. Ventana ideal para parar.'}</p><button class="ghost-btn" style="color:#fff;border-color:#59636e" data-action="restart">${state.racePhase==='race2'?'REINICIAR CARRERA':'CONTINUAR BAJO SC'}</button></div></div>${renderRaceBoard()}</div><div class="mini-game"><div class="race-kicker"><span>RADIO</span><b>APX</b></div><p style="color:#aeb3bb;font-size:11px">“Buen ritmo. Mantén la cabeza fría y cuida las gomas.”</p></div></div></div>`}
function renderRaceBoard(){return `<div class="race-leaderboard"><div class="table-row head"><span>POS</span><span>PILOTO</span><span>NEUM.</span><span>VUELTAS</span></div>${drivers.slice(0,6).map((d,i)=>`<div class="table-row"><b class="pos">${String(i+1).padStart(2,'0')}</b><span class="driver-name">${d[0]}<small>${d[1]}</small></span><span style="font-size:10px">${i%2?'M':'S'}</span><span class="muted">${18-i}</span></div>`).join('')}</div>`}
function bind(){document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{state.view=b.dataset.view;render()});document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{state.mode=b.dataset.mode;render()});document.querySelectorAll('[data-team]').forEach(b=>b.onclick=()=>{state.teamTab=b.dataset.team;render()});document.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>action(b.dataset.action));document.querySelectorAll('[data-tyre]').forEach(b=>b.onclick=()=>{state.selectedTyre=b.dataset.tyre;render()})}
function action(type){if(type==='start'){state.racePhase='quali';render();const light=document.querySelector('#sectorLight'), btn=document.querySelector('#qualButton');btn.onclick=()=>{if(!light.classList.contains('green')){light.className='sector-light yellow';document.querySelector('#qualStatus').textContent='SECTOR PERDIDO';return}light.className='sector-light purple';document.querySelector('#qualStatus').textContent='MEJOR SECTOR';btn.textContent='IR A LA PARRILLA';btn.onclick=()=>{state.racePhase='grid';render()}};setTimeout(()=>{light.className='sector-light green';document.querySelector('#qualStatus').textContent='¡AHORA!'},900);return}if(type==='upgrade'){if(state.upgradePoints){state.upgradePoints--;showToast('Mejora instalada · +1 ritmo');render()}return}if(type==='morale'){state.moral=Math.min(100,state.moral+4);showToast('Sesión completada · moral +4');render();return}if(type==='driver'){showToast('Entrenamiento registrado · XP -5');return}if(type==='pit'){state.racePhase='pit';render();setTimeout(()=>bindPit(),30);return}if(type==='restart'){state.round++;state.racePhase=null;state.view='home';showToast('Carrera completada · +3 puntos de desarrollo');state.upgradePoints+=3;render();return}if(type==='incident'){showToast('Vuelta limpia · ritmo constante');return}if(type==='cycle'){showToast('Vista alternada: neumáticos · vueltas');return}showToast('Función disponible durante la carrera')}
function bindPit(){const wheels=[...document.querySelectorAll('.wheel')];let done=0;wheels.forEach(w=>w.onclick=()=>{if(!w.classList.contains('done')){w.classList.add('done');done++;if(done===4){showToast('Parada perfecta · 2.41s');setTimeout(()=>{state.racePhase='race';render()},700)}}})}
function showToast(text){toast.textContent=text;toast.classList.add('show');clearTimeout(state.toast);state.toast=setTimeout(()=>toast.classList.remove('show'),1800)}
function renderPit(){return `<div class="race-screen"><div class="race-top"><span>R 01 · SAKHIR</span><span>BOXES</span></div><h1 class="race-title">PARADA <span style="color:var(--red)">RÁPIDA.</span></h1><div class="mini-game"><div class="race-kicker"><span>CAMBIO DE NEUMÁTICOS</span><b>2.41s OBJETIVO</b></div><p class="muted" style="color:#aeb3bb">Pulsa cada rueda cuando se ilumine. Una por una.</p><div class="pit-car"><div class="wheels"><i class="wheel"></i><i class="wheel"></i><i class="wheel"></i><i class="wheel"></i></div></div></div></div>`}
function renderQuali(){
	if(state.gridPreview){
		return `<div class="race-screen"><div class="race-top"><span>R ${String(state.round).padStart(2,'0')} · ${races[state.round-1]?.[1]?.toUpperCase()||'SAKHIR'}</span><span>PROCESANDO...</span></div><h1 class="race-title">CALCULANDO <span style="color:var(--red)">PARRILLA.</span></h1></div>`;
	}
	const sector=state.qualiSector+1;
	const lastScore = state.qualiScores[state.qualiScores.length-1];
	return `<div class="race-screen"><div class="race-top"><span>R ${String(state.round).padStart(2,'0')} · ${races[state.round-1]?.[1]?.toUpperCase()||'SAKHIR'}</span><span>CLASIFICACIÓN · ${sector}/3</span></div><h1 class="race-title">TIEMPO DE <span style="color:var(--red)">REACCIÓN.</span></h1><div class="mini-game"><div class="race-kicker"><span>SECTOR ${sector} · CRONÓMETRO 2000 MS</span><b id="qualStatus">${lastScore?`${lastScore.label} · ${lastScore.ms} MS`:'LISTO'}</b></div><p class="muted" style="color:#aeb3bb">Pulsa para lanzar el sector, y pulsa otra vez en cuanto la luz se ponga verde. 0-200ms = MORADO, 201-350ms = VERDE, 351ms+ = AMARILLO.</p><div class="sector-box"><div class="sector-light" id="sectorLight"></div><div class="stopwatch" id="stopwatch">0 MS</div></div><button class="pedal" id="qualButton">LANZAR SECTOR ${sector}</button></div><div class="mini-game"><div class="race-kicker"><span>VUELTA ACTUAL</span><b>${state.qualiScores.length}/3 SECTORES</b></div><div class="sector-progress">${[0,1,2].map(i=>`<i class="${state.qualiScores[i]?'done '+state.qualiScores[i].tier:''}">S${i+1}</i>`).join('')}</div></div></div>`;
}
function bestTeamPace(){ return Math.max(...teams.map(t => Number(t[1]))); }
function teamPaceOf(name){ const found = teams.find(t => t[0] === name); return found ? Number(found[1]) : 75; }
function qualiCeiling(gap){
	if(gap <= 5) return 1;
	if(gap <= 9) return 5;
	if(gap <= 13) return 10;
	return Math.min(22, 10 + Math.round((gap - 13) * 1.2));
}
function sectorBand(ms){
	if(ms <= 200) return {tier:'purple', label:'MORADO', points:3};
	if(ms <= 350) return {tier:'green', label:'VERDE', points:2};
	return {tier:'yellow', label:'AMARILLO', points:1};
}
function finalizeQuali(){
	const gap = Math.max(0, bestTeamPace() - teamPaceOf(state.selectedTeam || 'McLaren'));
	const ceiling = qualiCeiling(gap);
	const purpleCount = state.qualiScores.filter(s => s.tier === 'purple').length;
	const totalPoints = state.qualiScores.reduce((sum, s) => sum + s.points, 0);
	const perf = totalPoints / 9;
	const worst = Math.min(22, ceiling + 6);
	let position = purpleCount >= 2 ? ceiling : Math.round(ceiling + (1 - perf) * (worst - ceiling));
	state.qualiFinalPosition = Math.max(1, Math.min(22, position));
	state.gridPreview = true;
}
function driverCode(name){
	if(name==='TU') return 'TU';
	const clean = name.replace(/^[A-Z]\.\s*/, '');
	return clean.slice(0, 3).toUpperCase();
}
const circuitTracks = {
	1: 'M44.7,63.3 C42.9,74.6 56.1,79.5 57.0,86.0 C57.8,92.5 41.2,97.0 49.9,102.2 C58.7,107.4 98.3,112.8 109.6,117.3 C120.9,121.8 114.1,126.7 117.8,129.2 C121.5,131.7 129.4,131.0 131.7,132.4 C134.1,133.9 131.8,137.9 132.0,138.0 C132.2,138.0 121.5,131.9 133.1,132.6 C144.6,133.2 188.4,141.2 201.3,142.0 C214.3,142.8 208.9,140.4 210.7,137.4 C212.4,134.4 207.3,124.6 211.6,123.9 C215.8,123.2 228.9,135.1 236.2,133.1 C243.4,131.1 258.0,120.5 255.3,112.0 C252.7,103.6 231.5,87.9 220.2,82.6 C208.9,77.4 194.8,79.6 187.6,80.6 C180.4,81.6 184.4,88.6 176.9,88.8 C169.4,89.0 150.0,84.9 142.6,81.8 C135.2,78.8 135.9,77.3 132.5,70.6 C129.2,63.9 128.9,50.5 122.5,41.7 C116.2,33.0 103.3,20.7 94.6,18.0 C85.9,15.3 74.9,25.6 70.5,25.7 C66.0,25.8 72.2,12.1 67.9,18.4 C63.6,24.7 46.5,52.1 44.7,63.3 Z',
	2: 'M241.6,45.7 C237.1,41.4 216.7,29.7 203.2,28.2 C189.7,26.8 168.5,36.7 160.6,36.9 C152.6,37.1 154.2,30.4 155.3,29.4 C156.4,28.5 165.0,32.6 167.3,31.2 C169.5,29.8 171.4,23.4 168.6,21.2 C165.7,19.0 155.4,16.2 150.1,18.0 C144.8,19.8 144.5,14.8 136.6,32.2 C128.7,49.6 115.7,107.2 102.6,122.5 C89.5,137.9 67.3,122.4 57.9,124.1 C48.5,125.8 41.3,129.7 46.3,132.7 C51.3,135.6 80.6,141.5 87.9,142.0 C95.2,142.5 63.8,137.3 90.1,136.0 C116.4,134.6 218.5,137.0 245.7,134.1 C273.0,131.2 254.2,123.2 253.7,118.4 C253.2,113.5 247.5,107.1 242.8,104.8 C238.0,102.6 226.6,102.4 225.2,104.8 C223.8,107.3 246.8,117.6 234.2,119.7 C221.6,121.7 164.8,118.7 149.8,117.2 C134.7,115.6 138.9,114.9 143.8,110.3 C148.8,105.8 174.6,98.1 179.2,90.0 C183.8,81.9 171.3,69.0 171.4,61.6 C171.6,54.2 170.5,46.8 180.2,45.6 C190.0,44.4 219.6,54.3 229.8,54.3 C240.0,54.3 246.0,50.0 241.6,45.7 Z',
	3: 'M150.0,80.0 C150.0,72.5 130.0,58.3 120.0,55.0 C110.0,51.7 97.5,55.0 90.0,60.0 C82.5,65.0 75.0,77.5 75.0,85.0 C75.0,92.5 82.5,102.5 90.0,105.0 C97.5,107.5 110.0,104.2 120.0,100.0 C130.0,95.8 150.0,87.5 150.0,80.0 Z M150.0,80.0 C150.8,72.5 168.3,64.2 180.0,60.0 C191.7,55.8 207.5,52.5 220.0,55.0 C232.5,57.5 250.0,66.7 255.0,75.0 C260.0,83.3 257.5,97.5 250.0,105.0 C242.5,112.5 222.5,120.0 210.0,120.0 C197.5,120.0 185.0,111.7 175.0,105.0 C165.0,98.3 149.2,87.5 150.0,80.0 Z',
	4: 'M86.5,18.0 C78.2,26.6 74.9,77.8 73.5,94.0 C72.1,110.2 79.6,108.7 78.4,115.3 C77.1,121.8 64.6,130.1 65.9,133.5 C67.2,136.9 82.4,133.9 86.1,135.4 C89.8,136.8 87.6,142.0 88.2,142.0 C88.8,142.0 67.1,137.4 89.9,135.4 C112.6,133.3 200.5,134.6 224.5,129.7 C248.6,124.7 234.1,108.9 234.1,105.6 C234.1,102.3 231.9,123.6 224.5,109.7 C217.2,95.7 197.3,36.6 190.1,21.7 C183.0,6.9 186.4,17.6 181.6,20.7 C176.9,23.8 165.6,34.3 161.5,40.1 C157.4,45.9 157.0,51.1 157.3,55.6 C157.5,60.2 156.7,62.5 163.2,67.5 C169.6,72.4 190.3,79.1 196.1,85.2 C201.9,91.2 213.6,100.5 198.0,103.8 C182.4,107.2 117.6,107.0 102.4,105.1 C87.2,103.2 98.1,94.5 106.9,92.2 C115.7,90.0 151.7,95.3 155.3,91.4 C158.9,87.6 133.6,77.3 128.3,69.1 C123.1,61.0 130.6,51.1 123.7,42.6 C116.7,34.1 94.9,9.4 86.5,18.0 Z',
	5: 'M265.9,18.0 C260.4,12.5 223.8,18.2 221.8,18.4 C219.8,18.6 260.7,10.6 253.9,19.0 C247.1,27.5 193.5,59.2 181.0,69.2 C168.5,79.2 185.1,75.2 178.9,79.2 C172.8,83.2 150.9,88.9 144.1,93.1 C137.4,97.3 142.0,102.3 138.5,104.2 C134.9,106.2 128.7,102.4 122.9,105.0 C117.0,107.6 112.5,118.1 103.5,119.9 C94.6,121.6 80.3,114.0 69.0,115.6 C57.7,117.3 41.4,126.0 35.6,130.0 C29.8,133.9 32.7,137.4 34.1,139.4 C35.5,141.4 39.5,144.0 44.0,142.0 C48.6,140.0 54.5,130.2 61.4,127.4 C68.4,124.6 79.5,123.1 86.0,125.1 C92.6,127.1 92.8,136.8 100.7,139.2 C108.7,141.5 133.5,139.2 133.6,139.2 C133.7,139.1 106.7,139.9 101.2,138.8 C95.8,137.7 89.6,140.9 101.1,132.4 C112.7,123.9 157.3,95.5 170.5,88.0 C183.7,80.4 178.6,83.9 180.3,87.1 C182.0,90.3 180.6,106.9 180.7,106.9 C180.8,106.9 178.1,93.1 180.7,87.1 C183.3,81.1 188.6,72.3 196.5,70.7 C204.3,69.1 217.9,80.6 227.7,77.4 C237.5,74.2 248.9,61.6 255.3,51.7 C261.7,41.8 271.5,23.5 265.9,18.0 Z',
	6: 'M18.0,111.0 C20.5,114.6 34.9,116.1 38.3,118.9 C41.7,121.6 38.2,127.5 38.7,127.5 C39.1,127.5 16.2,117.6 40.8,118.6 C65.3,119.7 148.4,136.7 185.9,133.8 C223.5,130.8 254.2,110.1 265.9,101.2 C277.7,92.3 254.3,85.3 256.5,80.4 C258.7,75.5 274.8,77.7 279.0,71.9 C283.3,66.1 283.9,52.1 282.0,45.5 C280.1,38.9 270.5,33.1 267.4,32.4 C264.3,31.7 295.1,41.2 263.5,41.4 C231.8,41.5 108.7,35.6 77.6,33.1 C46.5,30.6 81.7,25.9 77.1,26.2 C72.5,26.6 54.0,31.1 50.0,35.2 C46.0,39.3 41.7,48.5 53.3,50.9 C64.9,53.3 98.3,43.7 119.7,49.5 C141.2,55.3 173.7,75.3 182.0,85.7 C190.3,96.1 176.3,106.0 169.5,111.8 C162.8,117.6 154.4,123.2 141.4,120.3 C128.4,117.4 104.6,97.6 91.5,94.6 C78.5,91.6 71.5,103.0 63.2,102.4 C54.9,101.7 48.6,91.4 42.0,90.6 C35.3,89.7 27.4,93.8 23.4,97.2 C19.4,100.6 15.5,107.4 18.0,111.0 Z',
	7: 'M36.4,18.0 C34.6,22.5 81.1,48.3 85.5,55.6 C89.9,62.8 62.8,61.4 62.8,61.5 C62.8,61.6 80.7,53.6 85.7,56.2 C90.7,58.8 87.0,69.2 92.8,77.0 C98.5,84.9 110.9,96.3 120.2,103.3 C129.5,110.3 139.8,117.3 148.5,119.3 C157.3,121.2 168.3,111.3 172.6,115.1 C176.9,118.9 174.0,141.7 174.3,142.0 C174.7,142.3 166.2,119.5 174.7,116.6 C183.2,113.8 210.5,127.0 225.3,124.8 C240.1,122.7 257.7,108.4 263.6,103.6 C269.5,98.8 262.9,96.4 260.5,95.9 C258.2,95.4 267.1,108.2 249.4,100.7 C231.7,93.1 170.2,60.7 154.3,50.6 C138.5,40.5 154.4,40.1 154.3,40.0 C154.2,40.0 163.4,52.3 153.7,50.4 C144.0,48.4 115.8,33.8 96.2,28.4 C76.7,23.0 38.2,13.5 36.4,18.0 Z',
	8: 'M18.0,119.6 C18.3,132.0 42.7,140.5 47.2,136.0 C51.7,131.5 43.1,100.3 44.8,92.4 C46.4,84.6 52.8,94.1 57.1,88.9 C61.5,83.7 65.1,68.3 70.8,61.1 C76.6,53.8 80.7,41.7 91.5,45.3 C102.3,48.9 126.0,77.2 135.7,82.9 C145.5,88.7 143.9,77.9 150.1,79.8 C156.4,81.7 168.7,90.2 173.1,94.2 C177.5,98.2 175.5,103.2 176.3,103.7 C177.2,104.2 173.4,96.4 178.4,97.0 C183.4,97.7 196.7,105.8 206.2,107.4 C215.7,108.9 222.7,111.9 235.3,106.4 C247.9,100.9 276.4,81.3 282.0,74.5 C287.6,67.7 273.4,65.1 268.8,65.7 C264.3,66.2 254.6,80.1 254.6,77.9 C254.6,75.7 267.4,57.6 268.8,52.4 C270.3,47.2 272.0,46.1 263.1,46.7 C254.2,47.2 224.6,49.8 215.3,55.8 C206.0,61.7 210.9,77.0 207.3,82.4 C203.7,87.7 213.2,97.5 193.6,87.8 C174.0,78.1 114.4,28.3 89.7,24.0 C65.0,19.6 57.5,45.8 45.6,61.7 C33.6,77.7 17.7,107.2 18.0,119.6 Z',
	9: 'M18.0,63.4 C15.1,70.5 18.8,76.3 24.1,81.7 C29.5,87.1 45.1,90.5 50.2,95.8 C55.4,101.1 46.7,109.0 55.2,113.4 C63.7,117.7 67.8,121.5 101.4,121.8 C134.9,122.0 226.4,119.6 256.5,115.0 C286.6,110.5 280.8,100.9 282.0,94.5 C283.2,88.1 266.7,83.6 263.6,76.6 C260.4,69.6 269.7,57.8 263.0,52.3 C256.2,46.9 230.5,43.2 223.1,43.9 C215.7,44.6 216.8,52.3 218.7,56.5 C220.7,60.8 231.4,64.1 234.9,69.6 C238.5,75.1 253.7,94.3 240.0,89.5 C226.4,84.8 171.6,45.9 152.9,41.1 C134.3,36.3 132.5,60.1 128.2,60.6 C123.9,61.1 130.0,38.1 127.0,44.1 C124.0,50.0 117.7,87.9 110.0,96.3 C102.4,104.7 91.1,98.4 81.1,94.5 C71.2,90.6 47.1,78.0 50.4,72.9 C53.7,67.8 91.1,67.3 100.8,64.0 C110.4,60.8 108.1,57.5 108.2,53.2 C108.3,48.9 112.4,40.5 101.4,38.2 C90.3,36.0 55.6,35.4 41.7,39.6 C27.8,43.8 20.9,56.4 18.0,63.4 Z',
	10: 'M73.9,30.7 C57.6,34.9 74.1,47.2 73.0,49.7 C71.9,52.2 65.9,43.4 67.4,45.7 C68.8,48.0 69.3,58.6 82.0,63.7 C94.6,68.8 127.9,75.5 143.4,76.3 C158.9,77.0 168.2,68.7 175.0,68.2 C181.7,67.7 181.5,69.1 183.9,73.3 C186.4,77.4 189.5,88.3 189.8,93.0 C190.2,97.7 194.8,101.6 186.2,101.5 C177.6,101.4 149.0,92.5 138.2,92.4 C127.4,92.3 124.2,97.8 121.5,100.7 C118.8,103.6 108.4,103.6 121.9,110.0 C135.3,116.4 183.7,133.8 202.2,139.1 C220.6,144.4 228.4,143.7 232.6,142.0 C236.9,140.3 227.9,132.1 227.9,129.2 C227.8,126.2 232.8,124.4 232.5,124.2 C232.2,124.1 228.9,130.4 226.0,128.0 C223.1,125.7 221.7,127.2 215.1,110.3 C208.6,93.3 195.3,41.8 186.8,26.4 C178.3,11.1 167.0,18.3 164.3,18.0 C161.6,17.7 185.8,22.7 170.7,24.8 C155.6,26.9 90.2,26.6 73.9,30.7 Z',
	11: 'M48.4,69.4 C44.7,78.9 50.2,84.4 64.2,93.5 C78.1,102.6 118.6,116.4 132.2,123.9 C145.8,131.5 140.8,137.6 146.0,138.8 C151.2,140.1 157.5,131.1 163.5,131.7 C169.5,132.2 177.5,142.1 181.9,142.0 C186.2,141.9 179.9,133.9 189.6,130.8 C199.3,127.7 229.5,126.3 239.8,123.3 C250.2,120.4 250.8,124.3 251.6,113.0 C252.4,101.8 250.7,68.8 244.7,55.9 C238.8,43.0 222.1,38.6 216.0,35.5 C209.9,32.4 209.8,35.8 208.3,37.5 C206.8,39.2 204.6,43.5 207.1,45.8 C209.6,48.2 220.3,49.2 223.2,51.6 C226.1,53.9 232.6,48.7 224.3,59.9 C216.1,71.1 185.4,110.1 173.5,119.0 C161.7,128.0 154.3,116.1 153.4,113.6 C152.6,111.0 168.8,109.2 168.4,103.8 C168.0,98.5 154.2,89.9 151.1,81.4 C148.1,73.0 158.2,63.9 150.0,53.3 C141.8,42.7 112.5,23.0 101.8,18.0 C91.0,13.0 88.0,20.4 85.4,23.5 C82.9,26.5 92.7,28.7 86.6,36.4 C80.4,44.0 52.1,59.9 48.4,69.4 Z',
	12: 'M246.1,43.9 C243.6,38.3 232.1,23.9 223.9,19.6 C215.7,15.2 215.1,11.3 196.9,18.0 C178.6,24.7 128.5,55.9 114.5,60.0 C100.4,64.1 113.5,41.9 112.6,42.7 C111.8,43.5 117.6,54.8 109.4,64.5 C101.1,74.2 69.8,94.4 63.2,100.8 C56.6,107.1 71.3,96.4 69.7,102.6 C68.2,108.8 48.8,137.2 53.9,137.8 C58.9,138.5 89.3,109.7 100.0,106.5 C110.7,103.3 115.8,117.9 118.0,118.5 C120.1,119.1 106.3,114.1 112.9,110.0 C119.5,105.9 145.9,94.8 157.3,93.8 C168.7,92.7 172.4,96.6 181.3,103.7 C190.1,110.7 201.8,129.5 210.5,135.9 C219.2,142.3 228.2,144.8 233.6,142.0 C239.1,139.2 245.2,125.0 243.4,119.3 C241.6,113.6 226.6,112.8 222.7,107.8 C218.9,102.8 226.8,94.3 220.3,89.4 C213.8,84.4 190.7,82.7 183.7,78.2 C176.7,73.7 171.4,68.6 178.3,62.3 C185.2,56.0 215.0,41.8 225.1,40.2 C235.2,38.7 235.3,52.4 238.8,53.0 C242.4,53.6 248.6,49.4 246.1,43.9 Z',
	13: 'M91.3,18.0 C88.0,26.5 83.8,63.8 83.2,72.8 C82.6,81.8 86.5,61.8 87.6,71.9 C88.6,82.0 87.8,122.5 89.6,133.4 C91.4,144.3 95.4,137.4 98.2,137.3 C100.9,137.2 104.3,139.2 106.1,132.8 C108.0,126.3 107.8,104.9 109.2,98.6 C110.6,92.2 112.5,94.3 114.5,94.7 C116.4,95.2 120.1,94.3 120.9,101.4 C121.6,108.4 111.0,130.2 118.9,137.0 C126.9,143.8 158.9,145.0 168.4,142.0 C177.9,139.0 170.2,125.3 176.1,119.2 C181.9,113.1 200.2,111.7 203.6,105.6 C207.1,99.6 194.6,90.0 196.8,82.8 C199.0,75.6 214.0,71.0 216.8,62.6 C219.6,54.2 215.5,38.1 213.3,32.5 C211.2,26.9 208.6,26.5 203.7,28.9 C198.9,31.3 196.9,42.0 184.4,46.7 C171.8,51.4 140.4,51.9 128.4,56.9 C116.4,62.0 115.8,81.3 112.3,76.8 C108.8,72.3 109.1,39.2 107.5,30.0 C106.0,20.9 105.6,23.7 102.9,21.7 C100.2,19.7 94.6,9.5 91.3,18.0 Z',
	14: 'M221.3,31.0 C225.6,10.3 212.3,19.5 206.0,18.0 C199.7,16.5 186.7,13.3 183.3,21.7 C179.9,30.1 199.0,59.3 185.3,68.5 C171.6,77.6 111.3,79.7 101.0,76.7 C90.6,73.8 123.8,52.2 123.2,50.9 C122.5,49.7 98.5,64.1 97.2,69.3 C95.9,74.6 100.6,82.2 115.4,82.4 C130.2,82.7 174.5,80.6 186.1,70.8 C197.6,61.1 180.2,31.4 184.7,24.1 C189.2,16.8 207.5,23.4 212.9,27.0 C218.3,30.7 222.7,27.7 216.9,46.0 C211.1,64.3 181.9,131.0 178.2,136.7 C174.5,142.4 209.7,87.5 194.8,80.1 C179.9,72.7 108.0,92.9 88.9,92.3 C69.8,91.6 78.7,84.2 80.3,76.3 C81.8,68.3 90.9,49.1 98.0,44.8 C105.1,40.6 122.4,51.1 122.7,50.5 C123.0,49.9 107.1,35.4 99.8,41.2 C92.5,47.1 76.6,76.3 78.7,85.5 C80.9,94.6 93.9,96.7 113.0,96.2 C132.1,95.7 184.0,76.3 193.5,82.3 C203.1,88.4 172.3,122.7 170.0,132.6 C167.7,142.6 171.1,158.9 179.6,142.0 C188.1,125.1 216.9,51.7 221.3,31.0 Z',
	15: 'M52.6,37.2 C49.6,40.2 50.6,39.1 52.2,45.2 C53.8,51.3 59.7,68.0 62.3,73.7 C65.0,79.4 66.1,72.5 67.9,79.5 C69.8,86.5 71.5,108.0 73.3,115.7 C75.1,123.5 76.5,123.2 78.7,125.9 C81.0,128.5 81.7,130.1 86.7,131.5 C91.8,132.8 103.8,134.8 108.9,134.1 C114.0,133.5 114.0,127.8 117.4,127.6 C120.8,127.4 127.3,130.5 129.3,132.9 C131.3,135.3 129.1,142.1 129.4,142.0 C129.7,141.9 114.9,134.2 131.3,132.3 C147.6,130.4 209.2,131.8 227.4,130.5 C245.6,129.3 237.2,127.2 240.6,124.9 C244.0,122.6 246.9,119.9 247.8,116.8 C248.7,113.7 248.7,108.8 246.2,106.4 C243.7,104.0 236.0,104.4 232.7,102.7 C229.4,101.0 226.5,96.2 226.5,96.3 C226.4,96.4 243.0,101.9 232.3,103.2 C221.7,104.5 177.2,104.6 162.6,104.0 C148.0,103.4 154.2,106.2 144.7,99.3 C135.2,92.5 115.7,74.3 105.7,62.9 C95.7,51.6 90.6,37.2 84.7,31.3 C78.9,25.4 73.1,29.7 70.7,27.5 C68.4,25.2 70.8,18.0 70.7,18.0 C70.7,18.0 73.5,24.3 70.5,27.5 C67.4,30.7 55.6,34.2 52.6,37.2 Z',
	16: 'M246.6,30.2 C244.6,26.8 240.2,24.0 235.6,23.5 C231.0,22.9 223.8,27.8 219.1,26.9 C214.3,26.0 213.1,18.7 207.1,18.0 C201.1,17.3 188.3,22.6 183.1,22.6 C177.9,22.6 181.5,16.8 176.0,18.1 C170.5,19.4 160.1,29.5 149.9,30.5 C139.7,31.4 125.0,23.1 114.7,24.0 C104.5,24.8 98.9,28.8 88.6,35.5 C78.2,42.3 55.8,47.6 52.5,64.5 C49.1,81.4 64.2,124.1 68.5,137.0 C72.8,150.0 72.9,142.0 78.3,142.0 C83.7,142.0 96.3,138.5 100.8,136.8 C105.2,135.0 104.8,134.5 105.1,131.5 C105.4,128.4 97.1,122.0 102.5,118.5 C108.0,115.0 131.7,115.2 137.9,110.4 C144.1,105.5 136.1,95.3 139.8,89.4 C143.4,83.5 156.6,80.7 159.7,74.8 C162.9,68.9 158.0,58.9 158.7,54.1 C159.4,49.3 159.9,47.8 163.9,46.1 C168.0,44.4 177.4,46.6 183.0,44.0 C188.6,41.5 190.4,29.6 197.6,30.7 C204.8,31.8 219.7,46.9 226.3,50.4 C232.9,53.9 233.8,52.9 237.3,51.8 C240.9,50.7 246.0,47.3 247.5,43.7 C249.1,40.1 248.6,33.6 246.6,30.2 Z',
	17: 'M32.7,41.4 C31.0,50.6 31.1,74.0 42.3,79.7 C53.6,85.4 90.4,75.0 100.3,75.4 C110.1,75.9 101.1,82.2 101.5,82.3 C101.9,82.4 96.5,75.5 102.6,75.9 C108.6,76.4 131.6,82.0 138.0,84.9 C144.5,87.8 140.4,93.0 141.1,93.3 C141.7,93.6 138.7,86.7 141.7,86.8 C144.7,86.9 155.8,91.5 158.9,93.9 C162.1,96.4 160.1,101.3 160.5,101.4 C160.9,101.6 146.6,88.1 161.1,94.9 C175.7,101.6 232.2,134.4 247.8,142.0 C263.4,149.6 251.6,144.4 254.7,140.8 C257.7,137.1 263.9,121.7 265.9,119.9 C267.8,118.2 266.2,132.6 266.4,130.2 C266.6,127.9 279.5,116.3 267.3,105.6 C255.2,94.9 208.7,69.4 193.6,66.2 C178.5,62.9 184.1,84.7 176.7,85.9 C169.4,87.2 155.3,75.0 149.7,73.8 C144.1,72.5 150.7,79.5 143.1,78.6 C135.6,77.8 109.1,73.1 104.2,68.9 C99.3,64.6 112.7,58.5 113.8,53.1 C114.9,47.6 117.1,41.8 110.9,36.0 C104.6,30.2 86.2,19.9 76.3,18.0 C66.5,16.1 59.3,20.7 52.0,24.6 C44.7,28.5 34.3,32.2 32.7,41.4 Z',
	18: 'M239.7,26.5 C234.7,22.3 224.1,16.3 219.0,18.0 C213.9,19.7 208.6,31.1 209.2,37.0 C209.8,42.9 220.7,47.8 222.6,53.4 C224.4,59.1 230.3,68.8 220.2,71.0 C210.2,73.1 178.9,70.9 162.2,66.3 C145.5,61.7 129.8,43.1 119.9,43.3 C110.0,43.5 109.4,66.1 102.7,67.3 C96.1,68.6 88.9,45.5 80.1,51.1 C71.4,56.7 51.1,87.3 50.1,101.0 C49.2,114.6 71.3,126.4 74.4,133.1 C77.4,139.9 68.5,141.6 68.6,141.6 C68.7,141.7 71.7,133.3 74.9,133.3 C78.1,133.4 82.8,151.8 87.9,142.0 C93.0,132.2 97.3,82.2 105.3,74.6 C113.2,67.0 120.4,92.1 135.6,96.3 C150.9,100.4 186.0,97.1 196.9,99.3 C207.8,101.6 196.5,107.5 201.1,110.0 C205.7,112.5 220.6,111.5 224.6,114.5 C228.5,117.5 224.8,128.0 224.9,127.9 C225.0,127.8 227.4,116.7 225.1,114.0 C222.8,111.2 208.8,111.8 211.4,111.5 C213.9,111.1 233.9,114.3 240.3,111.8 C246.7,109.3 248.4,107.7 249.9,96.3 C251.3,84.9 250.8,54.9 249.1,43.3 C247.5,31.7 244.8,30.7 239.7,26.5 Z',
	19: 'M256.6,18.0 C238.1,18.8 153.1,40.3 132.4,42.4 C111.6,44.6 132.0,31.1 131.9,31.1 C131.7,31.1 133.9,39.7 131.7,42.4 C129.5,45.2 118.5,43.2 118.7,47.5 C118.8,51.8 131.6,64.8 132.6,68.3 C133.5,71.7 127.1,70.2 124.2,68.2 C121.2,66.1 117.9,57.6 114.9,55.9 C112.0,54.1 105.9,53.6 106.4,57.4 C106.9,61.2 116.6,73.2 117.9,78.5 C119.2,83.8 118.0,87.1 114.2,89.3 C110.4,91.4 101.4,94.5 95.0,91.2 C88.6,88.0 84.7,70.6 76.1,69.8 C67.5,69.1 36.2,74.7 43.4,86.7 C50.7,98.7 107.6,137.8 119.8,142.0 C132.0,146.2 113.4,119.4 116.6,111.7 C119.7,104.0 131.6,103.6 138.7,95.8 C145.7,88.0 151.7,69.6 159.0,64.8 C166.2,60.0 176.2,68.7 182.3,67.1 C188.5,65.5 192.0,56.3 195.8,55.3 C199.7,54.2 199.9,60.9 205.3,61.0 C210.7,61.0 222.2,59.4 228.5,55.6 C234.7,51.7 239.6,39.8 243.0,37.9 C246.3,36.0 248.7,44.0 248.8,43.9 C248.8,43.8 242.0,41.7 243.3,37.4 C244.6,33.1 275.1,17.2 256.6,18.0 Z',
	20: 'M242.8,58.6 C246.8,42.7 242.7,34.1 236.4,28.4 C230.2,22.8 210.6,26.2 205.3,24.5 C200.1,22.7 205.2,18.0 205.1,18.0 C205.0,18.0 227.0,23.1 204.6,24.4 C182.2,25.6 95.2,22.6 70.7,25.4 C46.1,28.3 58.9,37.9 57.2,41.4 C55.5,44.9 56.5,45.6 60.3,46.2 C64.2,46.8 75.9,42.1 80.3,45.0 C84.6,47.9 74.0,59.1 86.3,63.6 C98.6,68.2 141.6,69.1 154.1,72.4 C166.5,75.6 157.5,81.0 161.0,83.1 C164.6,85.1 172.9,82.2 175.3,84.7 C177.7,87.2 176.0,95.7 175.3,98.1 C174.6,100.4 170.9,98.7 171.0,98.8 C171.1,98.9 174.9,101.2 175.7,98.8 C176.5,96.4 174.3,86.7 175.8,84.5 C177.3,82.3 180.6,83.1 184.9,85.7 C189.3,88.3 198.9,91.2 201.7,100.1 C204.6,109.0 201.1,132.0 201.9,139.0 C202.6,146.0 203.3,143.4 206.3,142.0 C209.3,140.6 218.9,133.9 220.0,130.8 C221.0,127.7 208.9,135.4 212.7,123.4 C216.5,111.4 238.8,74.4 242.8,58.6 Z',
	21: 'M235.0,50.8 C236.3,48.8 198.1,20.4 173.7,18.0 C149.3,15.6 106.7,29.9 88.6,36.3 C70.5,42.7 68.4,46.3 65.0,56.4 C61.6,66.4 64.7,86.8 68.2,96.8 C71.7,106.8 65.2,109.0 86.0,116.5 C106.7,124.0 173.8,143.5 192.7,142.0 C211.5,140.5 207.4,122.0 199.3,107.3 C191.2,92.7 148.1,65.2 143.8,54.0 C139.5,42.7 167.4,38.1 173.5,39.7 C179.6,41.3 173.3,63.0 180.5,63.7 C187.6,64.3 216.4,44.0 216.3,43.5 C216.2,43.0 187.0,61.9 179.9,60.8 C172.9,59.7 180.5,38.3 174.0,36.9 C167.6,35.4 146.4,46.9 141.3,52.1 C136.3,57.3 134.6,58.5 143.8,68.0 C153.1,77.5 189.2,97.1 196.9,109.0 C204.6,120.9 209.7,139.4 190.3,139.5 C170.8,139.6 100.9,123.2 80.4,109.5 C60.0,95.8 53.3,70.4 67.7,57.2 C82.0,44.0 138.5,31.3 166.4,30.2 C194.3,29.1 233.8,52.8 235.0,50.8 Z',
	22: 'M48.8,95.1 C47.4,99.2 36.9,101.5 48.0,108.7 C59.1,115.9 106.0,133.1 115.5,138.0 C125.0,143.0 83.3,137.9 104.8,138.6 C126.3,139.2 219.8,143.6 244.3,142.0 C268.9,140.4 250.8,144.1 252.0,129.1 C253.2,114.1 253.4,67.8 251.4,52.2 C249.4,36.6 245.7,41.2 240.0,35.7 C234.3,30.3 221.7,21.3 217.0,19.7 C212.4,18.0 212.5,23.4 212.1,26.0 C211.7,28.7 215.1,32.9 214.6,35.3 C214.2,37.8 209.3,40.5 209.4,40.6 C209.5,40.6 213.3,35.6 215.1,35.7 C217.0,35.9 220.5,38.5 220.4,41.3 C220.2,44.2 230.0,50.4 214.2,52.7 C198.4,55.0 140.6,58.5 125.6,55.4 C110.5,52.3 125.4,39.4 124.0,33.9 C122.7,28.5 120.3,25.3 117.5,22.6 C114.7,19.9 110.4,17.8 107.2,18.0 C104.0,18.2 101.7,23.4 98.4,23.7 C95.1,24.0 90.5,12.5 87.7,19.8 C84.8,27.0 86.6,56.6 81.3,67.2 C76.0,77.9 61.5,78.9 56.0,83.6 C50.6,88.2 50.1,90.9 48.8,95.1 Z',
	23: 'M81.7,23.3 C78.1,36.0 68.0,82.0 66.1,98.1 C64.3,114.3 71.3,114.7 70.5,120.2 C69.8,125.7 61.6,128.4 61.6,131.0 C61.6,133.7 69.0,134.7 70.5,136.2 C72.0,137.7 70.3,140.1 70.8,140.1 C71.2,140.0 48.2,135.6 73.4,135.9 C98.5,136.3 194.5,141.9 221.5,142.0 C248.5,142.1 233.8,140.2 235.4,136.3 C237.0,132.5 230.5,122.8 231.0,119.0 C231.5,115.3 238.9,114.0 238.4,113.7 C237.9,113.5 237.5,130.6 228.1,117.6 C218.6,104.7 192.8,52.0 181.5,36.1 C170.2,20.2 165.5,23.9 160.3,22.3 C155.1,20.6 154.2,27.0 150.1,26.3 C146.0,25.5 139.7,19.3 135.7,18.0 C131.6,16.7 131.1,16.8 125.7,18.6 C120.3,20.5 109.6,28.7 103.3,29.2 C97.0,29.8 91.7,23.0 88.1,22.0 C84.5,21.0 85.4,10.6 81.7,23.3 Z',
	24: 'M18.0,122.8 C15.5,133.4 24.2,134.3 29.5,136.9 C34.9,139.4 46.1,145.7 50.3,138.3 C54.4,131.0 49.2,102.7 54.4,92.7 C59.6,82.8 76.6,78.1 81.5,78.5 C86.5,78.9 80.8,91.9 84.2,95.1 C87.5,98.3 97.9,104.4 101.7,97.6 C105.4,90.9 101.9,63.2 106.7,54.5 C111.5,45.9 125.0,33.4 130.4,45.6 C135.8,57.9 132.2,114.7 139.3,128.0 C146.3,141.3 163.6,129.7 172.7,125.5 C181.9,121.3 185.4,104.8 194.0,102.8 C202.7,100.8 213.0,112.7 224.6,113.5 C236.1,114.2 255.4,104.1 263.3,107.2 C271.3,110.4 270.6,131.1 272.1,132.4 C273.5,133.7 270.4,119.5 272.1,115.2 C273.7,110.9 305.3,122.2 282.0,106.7 C258.7,91.1 159.6,33.5 132.2,21.7 C104.7,9.8 123.9,34.7 117.5,35.7 C111.1,36.7 96.2,27.7 93.5,27.7 C90.9,27.8 109.8,28.4 101.7,36.0 C93.5,43.6 58.7,58.9 44.8,73.3 C30.9,87.8 20.5,112.2 18.0,122.8 Z'
};
function circuitTrackPath(){
	return circuitTracks[state.round] || circuitTracks[1];
}
function flagFor(country){
	const flags={'Australia':'🇦🇺','China':'🇨🇳','Japón':'🇯🇵','Bahréin':'🇧🇭','Arabia Saudí':'🇸🇦','Miami':'🇺🇸','Canadá':'🇨🇦','Mónaco':'🇲🇨','España':'🇪🇸','Austria':'🇦🇹','Gran Bretaña':'🇬🇧','Bélgica':'🇧🇪','Hungría':'🇭🇺','Países Bajos':'🇳🇱','Italia':'🇮🇹','Azerbaiyán':'🇦🇿','Singapur':'🇸🇬','Estados Unidos':'🇺🇸','México':'🇲🇽','Brasil':'🇧🇷','Las Vegas':'🇺🇸','Qatar':'🇶🇦','Abu Dhabi':'🇦🇪'};
	return flags[country]||'🏁';
}
function weatherLabel(){
	if(state.raceWeather !== 'lluvia') return {icon:'☀', text:'Seco'};
	const p = Math.round(state.rainPercent || 0);
	if(p <= 10) return {icon:'☀', text:`Seco ${p}%`};
	if(p <= 75) return {icon:'🌦️', text:`Intermedio ${p}%`};
	return {icon:'⛈️', text:`Extrema ${p}%`};
}
function rainCategory(){
	if(state.raceWeather !== 'lluvia') return 'dry';
	const p = state.rainPercent || 0;
	if(p <= 10) return 'dry';
	if(p <= 75) return 'inter';
	return 'wet';
}
function tyreDot(code){
	const colors={S:'#e10600',M:'#ffd400',H:'#f2f2f2',I:'#00a651',W:'#0057ff'};
	return `<i class="tyre-dot" style="background:${colors[code]||'#888'}" title="${code}"></i>`;
}
function renderGrid(){
	const tyres=[['S','BLANDO','SECO'],['M','MEDIO','SECO'],['H','DURO','SECO'],['I','INTER','LLUVIA'],['W','EXTREMA','LLUVIA']];
	const race = races[state.round-1] || ['00','Circuito','',57];
	const list = state.startingGrid && state.startingGrid.length ? state.startingGrid : [];
	const gapOf = (entry) => entry.gapSeconds != null ? entry.gapSeconds : (() => { const [m,s]=entry.time.split(':'); return parseInt(m)*60+parseFloat(s) - (() => { const [m0,s0]=list[0].time.split(':'); return parseInt(m0)*60+parseFloat(s0); })(); })();
	return `<div class="race-screen grid-screen"><div class="grid-layout">
		<div class="grid-sidebar">
			<div class="grid-sidebar-title">${state.redFlag?'ORDEN ANTES DE LA BANDERA':'POSICIONES'}</div>
			${list.map((entry,index)=>`<div class="grid-pos-row ${entry.driver[0].startsWith('TU')?'user-row':''}"><b>${index+1}</b>${entry.tyre?tyreDot(entry.tyre):''}<span>${entry.driver[0].startsWith('TU')?'TU':driverCode(entry.driver[0])}</span><small>${index?'+'+gapOf(entry).toFixed(2):''}</small></div>`).join('')}
		</div>
		<div class="grid-main">
			<div class="grid-header"><span>${flagFor(race[1])} ${race[1]}</span><b>${race[2]} · 🌧️ ${Math.round((race[4]??0.1)*100)}%</b></div>
			<div class="grid-driver"><strong>TU</strong><span>${state.redFlag?'RELANZAMIENTO':state.selectedTeam||'SIN EQUIPO'}</span></div>
			<div class="grid-track"><svg viewBox="0 0 300 160" class="track-svg"><path d="${circuitTrackPath()}" fill="none" stroke="#8a93a0" stroke-width="6"/></svg></div>
			<div class="grid-badges">
				<div class="grid-badge weather">${weatherLabel().icon}<span>${weatherLabel().text}</span></div>
				<div class="grid-badge position">${state.gridPosition||'-'}<span>Posición</span></div>
				<div class="grid-badge laps">${state.redFlag?state.raceLap:0}/${race[3]||57}<span>Vuelta</span></div>
			</div>
			<div class="grid-fuel"><div class="fuel-gauge"><i></i></div><span>100% combustible · ${race[3]||57} vueltas estimadas</span></div>
			<div class="mini-game"><div class="race-kicker"><span>NEUMÁTICOS DE SALIDA</span><b>${weatherLabel().icon} ${weatherLabel().text}</b></div><div class="tyre-options">${tyres.map(t=>{const recommended=(rainCategory()==='wet'&&t[0]==='W')||(rainCategory()==='inter'&&t[0]==='I')||(rainCategory()==='dry'&&['S','M','H'].includes(t[0]));return `<button class="tyre ${state.selectedTyre===t[1]?'selected':''}" data-tyre="${t[1]}"><b>${t[0]}</b><br>${t[1]}<small>${t[2]}${recommended?' ✓':''}</small></button>`;}).join('')}</div></div>
			<div class="grid-lights"><div class="race-kicker"><span>SEMÁFORO DE SALIDA</span><b id="startStatus">${state.startReady?'¡SALIDA!':state.selectedTyre?'PULSA PARA ENCENDER':'ELIGE NEUMÁTICO'}</b></div><div class="lights">${[1,2,3,4,5].map(()=>`<i class="light ${state.lightTimer?'on':''}"></i>`).join('')}</div></div>
			<button class="pedal start-race-btn ${state.startReady?'green':''}" id="startButton">${state.startReady?'ACELERAR →':state.selectedTyre?(state.redFlag?'RELANZAR CARRERA':'COMENZAR LA CARRERA'):'ELIGE NEUMÁTICO'}</button>
		</div>
	</div></div>`;
}
function renderRace(){if(state.racePhase==='quali')return renderQuali();if(state.racePhase==='grid')return renderGrid();if(state.racePhase==='pit')return renderPit();return renderRaceProxy();}
function setupQuali(){
	if(state.gridPreview){
		const confirm=document.querySelector('#confirmGrid');
		if(confirm)confirm.onclick=()=>{state.racePhase='grid';state.gridPreview=false;state.selectedTyre=rainCategory()==='wet'?'EXTREMA':rainCategory()==='inter'?'INTER':null;state.lightTimer=false;render();setupGrid()};
		return;
	}
	const light=document.querySelector('#sectorLight');
	const button=document.querySelector('#qualButton');
	const stopwatch=document.querySelector('#stopwatch');
	if(!light||!button)return;
	let goTime=null;
	let armed=false;
	let ticking=null;
	button.onclick=()=>{
		if(!armed){
			armed=true;
			goTime=null;
			button.textContent='ESPERA...';
			light.className='sector-light';
			if(stopwatch)stopwatch.textContent='0 MS';
			const delay=500+Math.random()*1200;
			setTimeout(()=>{
				if(!armed)return;
				light.className='sector-light green';
				goTime=Date.now();
				button.textContent='¡PULSA!';
				ticking=setInterval(()=>{ if(stopwatch&&goTime)stopwatch.textContent=(Date.now()-goTime)+' MS'; },30);
			},delay);
			return;
		}
		armed=false;
		clearInterval(ticking);
		let scoreEntry;
		if(goTime===null){
			light.className='sector-light yellow';
			document.querySelector('#qualStatus').textContent='SALIDA EN FALSO · 0 MS';
			scoreEntry={tier:'yellow',label:'SALIDA EN FALSO',ms:0,points:0};
		} else {
			const elapsed=Math.min(2000,Date.now()-goTime);
			const band=sectorBand(elapsed);
			light.className='sector-light '+band.tier;
			document.querySelector('#qualStatus').textContent=`${band.label} · ${elapsed} MS`;
			scoreEntry={tier:band.tier,label:band.label,ms:elapsed,points:band.points};
		}
		state.qualiScores.push(scoreEntry);
		goTime=null;
		if(state.qualiScores.length>=3){
			finalizeQuali();
			setTimeout(()=>{render();setupQuali()},700);
		} else {
			state.qualiSector++;
			setTimeout(()=>{render();setupQuali()},700);
		}
	};
}
function setupGrid(){document.querySelectorAll('[data-tyre]').forEach(button=>button.onclick=()=>{state.selectedTyre=button.dataset.tyre;state.startReady=false;render();setupGrid()});const button=document.querySelector('#startButton');if(!button)return;button.onclick=()=>{if(!state.selectedTyre){showToast('Selecciona un neumático para salir');return}if(!state.lightTimer){state.lightTimer=true;render();setupGrid();setTimeout(()=>{state.lightTimer=false;state.startReady=true;render();setupGrid()},1700);return}if(state.startReady){state.racePhase='race';state.lightTimer=false;state.startReady=false;render()}};}
function action(type){if(type==='start'){state.racePhase='quali';state.qualiSector=0;state.qualiScores=[];state.gridPreview=false;render();setupQuali();return}if(type==='upgrade'){if(state.upgradePoints){state.upgradePoints--;showToast('Mejora instalada · +1 ritmo');render()}return}if(type==='morale'){state.moral=Math.min(100,state.moral+4);showToast('Sesión completada · moral +4');render();return}if(type==='driver'){showToast('Entrenamiento registrado · XP -5');return}if(type==='pit'){state.racePhase='pit';render();setTimeout(()=>bindPit(),30);return}if(type==='restart'){state.round++;state.racePhase=null;state.view='home';showToast('Carrera completada · +3 puntos de desarrollo');state.upgradePoints+=3;render();return}if(type==='incident'){showToast('Vuelta limpia · ritmo constante');return}if(type==='cycle'){showToast('Vista alternada: neumáticos · vueltas');return}showToast('Función disponible durante la carrera')}
const originalRenderRace=renderRace; renderPit;
const renderRaceProxy=renderRace;
renderRace=function(){return state.racePhase==='pit'?renderPit():renderRaceProxy()};
render();

// Final interaction layer for the manager and race weekend.
function teamColor(team){const found=teams.find(item=>item[0]===team);return found?found[2]:'red'}
function iconTeam(color='red'){return `<i class="team-tag ${color}"></i>`}
function carImage(team){const files={'McLaren':'MCLAREN.png','Ferrari':'FERRARI.png','Red Bull Racing':'RED BULL RACING.png','Mercedes':'MERCEDES.png','Aston Martin':'ASTON MARTIN.png','Alpine':'ALPINE.png','Haas':'HAAS.png','Williams':'WILLIAMS.png','RB Formula 1 Team':'RB FORMULA 1 TEAM.png','Audi':'AUDI.png','Cadillac':'CADILLAC.png'};return files[team]||''}
function carThumb(team){const src=carImage(team);return src?`<img class="championship-car" src="${src}" alt="Coche ${team}">`:''}
function standings(rows=state.currentStandings){const ordered=[...rows].sort((a,b)=>Number(b[2])-Number(a[2]));return `<div class="table championship-table"><div class="table-row head"><span>POS</span><span>COLOR</span><span>PILOTO / EQUIPO</span><span>COCHE</span><span>PUNTOS</span></div>${ordered.map((d,i)=>`<div class="table-row"><b class="pos">${String(i+1).padStart(2,'0')}</b><span>${iconTeam(teamColor(d[1]))}</span><span class="driver-name">${d[0]}<small>${d[1]}</small></span><span>${carThumb(d[1])}</span><b class="points">${d[2]}</b></div>`).join('')}</div>`}
const visualStyle=document.createElement('style');visualStyle.textContent='.team-tag.alpine{background:#8dd7ef}.team-tag.white{background:#fff;border:1px solid #bfc4c8}.team-tag.navy{background:#102d65}.team-tag.rb{background:#1b3f9c;border:2px solid #000}.team-tag.cadillac{background:linear-gradient(180deg,#ffffff 50%,#0a0a0a 50%);border:1px solid #000}.team-tag.silver{background:#9da4aa}.stats-team-name{width:125px;font-size:12px;font-weight:700}.result-position{font:800 24px Barlow Condensed;color:var(--red)}.mini-map{height:130px;background:#171c23;border:1px solid #48515d;border-radius:4px;position:relative;overflow:hidden}.map-label{position:absolute;top:10px;left:12px;color:#aeb3bb;font-size:9px;letter-spacing:1px}.track-line{position:absolute;left:15%;top:30px;width:70%;height:74px;border:8px solid #65707b;border-radius:48% 52% 45% 55%;transform:rotate(-12deg)}.track-line i{display:block;width:100%;height:100%;border:2px dashed #f5f4ef;border-radius:inherit}.map-dot{position:absolute;width:9px;height:9px;border-radius:50%;box-shadow:0 0 10px currentColor}.map-dot.user{background:var(--red);color:var(--red);left:52%;top:56px}.map-dot.rival{background:var(--yellow);color:var(--yellow);left:70%;top:85px}.race-progress{height:8px;background:#29313b;border-radius:4px;overflow:hidden;margin:13px 0}.race-progress i{display:block;height:100%;background:var(--red);transition:width .2s}.map-position{position:absolute;right:12px;bottom:10px;color:#fff;font-size:11px;font-weight:700}.user-row{background:#42262b!important;outline:1px solid var(--red)}.retired-row{opacity:.45}.qualifying-list{max-height:470px;overflow:auto;margin:8px -4px 14px}.qualifying-list .table-row{padding-top:8px;padding-bottom:8px}.qualifying-list .driver-name small{font-size:9px}.grid-layout{display:flex;gap:16px;align-items:flex-start}.grid-sidebar{width:150px;flex-shrink:0;background:#171c23;border:1px solid #2b323c;border-radius:8px;max-height:640px;overflow:auto}.grid-sidebar-title{padding:10px 12px;font-size:10px;letter-spacing:1px;color:#aeb3bb;border-bottom:1px solid #2b323c;position:sticky;top:0;background:#171c23}.grid-pos-row{display:flex;align-items:center;gap:8px;padding:7px 12px;font-size:11px;border-bottom:1px solid #22272f}.grid-pos-row b{width:16px;color:#aeb3bb}.grid-pos-row span{flex:1;font-weight:700}.grid-pos-row small{color:#6f7883;font-size:9px}.grid-pos-row.user-row{background:#42262b!important}.grid-main{flex:1;min-width:0}.grid-header{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#aeb3bb;margin-bottom:8px}.grid-driver{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}.grid-driver strong{font:800 22px Barlow Condensed;color:#fff}.grid-driver span{color:var(--red);font-weight:700;font-size:12px}.grid-track{background:#171c23;border:1px solid #2b323c;border-radius:8px;padding:10px;margin-bottom:12px}.track-svg{width:100%;height:120px}.grid-badges{display:flex;gap:8px;margin-bottom:12px}.grid-badge{flex:1;background:#171c23;border:1px solid #2b323c;border-radius:8px;padding:10px 6px;text-align:center;font:800 16px Barlow Condensed;color:#fff}.grid-badge span{display:block;font:600 9px/1.4 inherit;letter-spacing:.5px;color:#aeb3bb;margin-top:2px}.grid-badge.weather{font-size:20px}.grid-fuel{display:flex;align-items:center;gap:10px;margin-bottom:12px;font-size:11px;color:#aeb3bb}.fuel-gauge{flex:1;height:8px;background:#29313b;border-radius:4px;overflow:hidden}.fuel-gauge i{display:block;width:100%;height:100%;background:var(--yellow)}.grid-lights{margin:12px 0}.start-race-btn{width:100%;margin-top:10px}.tyre-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0;border:1px solid rgba(0,0,0,.35)}.grid-pos-row.clickable{cursor:pointer}.grid-pos-row.clickable:hover{background:#20262f}.stopwatch{font:800 28px Barlow Condensed;color:#fff;text-align:center;margin-top:8px}.sector-light.purple{background:#b026ff;box-shadow:0 0 16px #b026ff}.sector-light.green{background:#00c853;box-shadow:0 0 16px #00c853}.sector-light.yellow{background:#ffd400;box-shadow:0 0 16px #ffd400}.sector-progress i.purple{border-color:#b026ff;color:#b026ff}.sector-progress i.green{border-color:#00c853;color:#00c853}.sector-progress i.yellow{border-color:#ffd400;color:#ffd400}';document.head.appendChild(visualStyle);
function renderHome(){const next=races[state.round-1]||['FIN','Final de temporada',''];return `<div class="content"><div class="eyebrow">CAMPAÑA ACTIVA · 2026</div><h1 class="page-title">TU CARRERA.<br><span>TU RITMO.</span></h1><div class="hero-grid"><section class="panel next-race"><div class="race-kicker"><span>PRÓXIMA CARRERA</span><b>${next[0]} / 24</b></div><div class="race-name">${next[1].toUpperCase()}<br><span>GRAND PRIX</span></div><div class="race-meta"><span>◎ ${next[3]||57} vueltas</span></div><button class="primary-btn" data-action="start">PREPARAR FIN DE SEMANA →</button></section><section class="panel"><div class="stat-tile"><div><small>Puntos</small><strong>72</strong></div><span class="muted">+18</span></div><div class="stat-tile"><div><small>Reputación</small><strong>68%</strong></div><span>+4%</span></div></section></div><div class="section-head"><h2>MUNDIAL DE PILOTOS</h2><span class="muted">TOP 5 · 2026</span></div>${standings()}</div>`}
function renderStats(){const tabs=[['drivers','PILOTOS'],['constructors','CONSTRUCTORES'],['results','RESULTADOS']];let body='';if(state.statsTab==='drivers')body=`<div class="section-head"><h2>CAMPEONATO DE PILOTOS</h2><span class="muted">22 PILOTOS</span></div>${standings(drivers)}`;if(state.statsTab==='constructors')body=`<div class="section-head"><h2>CAMPEONATO DE CONSTRUCTORES</h2><span class="muted">11 EQUIPOS</span></div><div class="panel">${teams.map((t,i)=>`<div class="rhythm"><strong>${i+1}</strong><span class="stats-team-name">${iconTeam(t[2])}${t[0]}</span><div class="bar"><i style="width:${t[1]}%"></i></div><b>${Number(t[1])*2}</b></div>`).join('')}</div>`;if(state.statsTab==='results')body=`<div class="section-head"><h2>RESULTADOS DE TEMPORADA</h2><span class="muted">APEX GP · TU PILOTO</span></div><div class="panel result-list">${races.slice(0,state.round).map((r,i)=>`<div class="car-card"><div><strong>R${r[0]} · ${r[1]}</strong><small>${r[2]} · Clasificación P${Math.min(5+i%4,10)}</small></div><b class="result-position">P${5-i%3}</b></div>`).join('')}</div>`;return `<div class="content"><div class="eyebrow">DATOS EN TIEMPO REAL</div><h1 class="page-title">ESTADÍSTI<span>CAS</span></h1><div class="tabs">${tabs.map(t=>`<button class="tab ${state.statsTab===t[0]?'active':''}" data-stats="${t[0]}">${t[1]}</button>`).join('')}</div>${body}</div>`}
function renderCar(){const items=[['motor','MOTOR','Potencia en recta'],['aero','AERODINÁMICA','Carga y eficiencia'],['chassis','CHASIS','Equilibrio en curva'],['electronics','ELECTRÓNICA','Gestión de energía']];const average=Math.round(Object.values(state.carStats).reduce((a,b)=>a+b,0)/4);return `<div class="section-head"><h2>APX-26 / DESARROLLO</h2><span class="muted">MEDIA ${average} · ${state.upgradePoints} PUNTOS</span></div><div class="panel">${items.map(x=>`<div class="car-card"><div><strong>${x[1]}</strong><small>${x[2]}</small><div class="bar"><i style="width:${state.carStats[x[0]]}%"></i></div></div><div><div class="level">${state.carStats[x[0]]}</div><span class="upgrade" data-action="upgrade" data-upgrade="${x[0]}">${state.upgradePoints?' +1 · MEJORAR':'SIN PUNTOS'}</span></div></div>`).join('')}</div>`}
function renderStaff(){const upgrades=[['agent','AGENTE','Contrato y objetivos','€4M'],['psychologist','PSICÓLOGO','Moral y rendimiento','€2M'],['trainer','ENTRENADOR','Media del piloto','€2M']];const agentLevel=state.staff.agent;const agentIncome=agentLevel<=5?0.5:agentLevel<=10?1:agentLevel<=15?1.5:2;return `<div class="section-head"><h2>STAFF Y CONTRATOS</h2><span class="muted">€ ${(state.money/1000000).toFixed(1)}M · NIVEL MÁX 20</span></div><div class="staff-grid">${upgrades.map(x=>`<div class="staff-card"><div class="staff-icon">${x[0]==='agent'?'⌁':x[0]==='psychologist'?'◎':'↗'}</div><strong>${x[1]} · NV ${state.staff[x[0]]}/20</strong><p>${x[2]}${x[0]==='agent'?` · aporta €${agentIncome}M por carrera`:''}. Cada nivel mejora el efecto del personal.</p><button class="ghost-btn" data-action="staff" data-staff="${x[0]}">${state.staff[x[0]]>=20?'NIVEL MÁXIMO':'MEJORAR · '+x[3]}</button></div>`).join('')}</div><div class="section-head"><h2>PATROCINADORES</h2><span class="muted">3 / 3 ACTIVOS</span></div><div class="panel">${[['VOLT ENERGY','€180K / carrera','Podio: +€350K'],['NOVA TECH','€120K / carrera','P1: +€500K'],['APEX WEAR','€90K / carrera','Top 5: +€80K']].map(x=>`<div class="car-card"><div><strong>${x[0]}</strong><small>${x[1]} · ${x[2]}</small></div><b style="color:var(--green)">ACTIVO</b></div>`).join('')}</div>`}
function renderDriver(){const labels=[['quali','CLASIFICACIÓN'],['race','CARRERA'],['tyres','DESGASTE'],['overtake','ADELANTAR'],['defend','DEFENDER']];const average=Math.round(Object.values(state.driverStats).reduce((a,b)=>a+b,0)/5);const xp=state.xp||0;return `<div class="section-head"><h2>PERFIL DE PILOTO</h2><span class="muted">MEDIA <b style="color:var(--red);font-size:18px">${average}</b> / 100 · XP: <b style="color:#fff">${xp}</b></span></div><div class="panel">${labels.map(x=>`<div class="car-card"><div><strong>${x[1]}</strong><small>Potencial de mejora disponible</small><div class="bar"><i style="width:${state.driverStats[x[0]]}%"></i></div></div><div><div class="level">${state.driverStats[x[0]]}</div><span class="upgrade" data-action="driver" data-driver="${x[0]}" style="${xp<5?'opacity:.4':''}">+1 · 5 XP</span></div></div>`).join('')}</div>`}
function raceBoard(){const suffix=state.raceInfo==='tyres'?'NEUMÁTICOS':state.raceInfo==='laps'?'VUELTAS':'POSICIONES';return `<div class="race-leaderboard"><div class="table-row head"><span>POS</span><span>PILOTO</span><span>${suffix}</span><span>GAP</span></div>${drivers.slice(0,8).map((d,i)=>`<div class="table-row"><b class="pos">${String(i+1).padStart(2,'0')}</b><span class="driver-name">${iconTeam(teamColor(d[1]))}${d[0]}<small>${d[1]}</small></span><span style="font-size:10px">${state.raceInfo==='tyres'?(i%3?'M':'S'):state.raceInfo==='laps'?`${18-i} L`:`${i?'+0.'+(i*146):'LEAD'}`}</span><span class="muted">${state.raceInfo==='positions'?'':`${i+1}.2s`}</span></div>`).join('')}</div>`}
function raceMap(){return `<div class="mini-map"><span class="map-label">SAKHIR · SECTOR 2</span><div class="track-line"><i></i></div><div class="map-dot user"></div><div class="map-dot rival"></div></div>`}
function renderRace(){if(state.racePhase==='quali')return renderQuali();if(state.racePhase==='grid')return renderGrid();if(state.racePhase==='pit')return renderPit();return `<div class="race-screen"><div class="race-top"><span>R 01 · SAKHIR · VUELTA 18 / 57</span><button class="info-toggle" data-action="cycle">◉ ${state.raceInfo.toUpperCase()}</button></div><h1 class="race-title">P05 <span style="color:${state.redFlag?'var(--red)':'var(--green)'}">${state.redFlag?'BANDERA ROJA':'+8 PUNTOS'}</span></h1><div class="race-layout"><div><div class="mini-game"><div class="race-kicker"><span>CONTROL DE CARRERA</span><b style="color:${state.scActive?'var(--yellow)':'var(--green)'}">${state.scActive?'SAFETY CAR':'EN PISTA'}</b></div>${raceMap()}<p style="font-size:13px">${state.scActive?'Pelotón agrupado. Puedes parar sin perder tanto tiempo.':'Ritmo competitivo. El mapa muestra tu posición en pista.'}</p><div class="action-row"><button class="primary-btn" data-action="pit">PARAR EN BOXES</button><button class="ghost-btn" data-action="incident">${state.scActive?'CONTINUAR BAJO SC':'SIMULAR VUELTA'}</button><button class="ghost-btn" data-action="safety">${state.scActive?'SAFETY CAR ACTIVO':'PROVOCAR SAFETY CAR'}</button><button class="ghost-btn" data-action="redflag">${state.redFlag?'REINICIAR CARRERA':'BANDERA ROJA'}</button></div></div>${raceBoard()}</div><div class="mini-game"><div class="race-kicker"><span>RADIO · TELEMETRÍA</span><b>APX</b></div><p style="color:#aeb3bb;font-size:11px">${state.scActive?'Todos juntos. Box ahora es una buena opción.':'Buen ritmo. Cuida el neumático medio.'}</p><div class="bar"><i style="width:${state.scActive?42:61}%;background:var(--yellow)"></i></div><small style="color:#aeb3bb">Desgaste de gomas</small></div></div></div>`}
function bind(){document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{state.view=b.dataset.view;render()});document.querySelectorAll('[data-team]').forEach(b=>b.onclick=()=>{state.teamTab=b.dataset.team;render()});document.querySelectorAll('[data-stats]').forEach(b=>b.onclick=()=>{state.statsTab=b.dataset.stats;render()});document.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>action(b.dataset.action,b));document.querySelectorAll('[data-tyre]').forEach(b=>b.onclick=()=>{state.selectedTyre=b.dataset.tyre;render()});if(state.racePhase==='quali')setupQuali();if(state.racePhase==='grid')setupGrid()}
function render(){document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===state.view));if(state.racePhase){app.innerHTML=renderRace();bind();return}app.innerHTML=state.view==='home'?renderHome():state.view==='season'?renderSeason():state.view==='stats'?renderStats():renderTeam();bind()}
function action(type,button){if(type==='start'){state.racePhase='quali';state.qualiSector=0;state.qualiScores=[];state.gridPreview=false;state.selectedTyre=null;render();return}if(type==='upgrade'){const key=button?.dataset.upgrade;if(!key||!state.upgradePoints)return showToast('No quedan puntos de desarrollo');if(state.carStats[key]>=100)return showToast('Esta estadística ya está en 100');state.carStats[key]++;state.upgradePoints--;showToast(`${key.toUpperCase()} mejorado · media del coche actualizada`);render();return}if(type==='staff'){const key=button?.dataset.staff;const costs={agent:4000000,psychologist:2000000,trainer:2000000};const cost=costs[key];if(state.staff[key]>=20)return showToast('Nivel máximo alcanzado (20)');if(state.money<cost)return showToast('Dinero insuficiente');state.money-=cost;state.staff[key]++;if(key==='psychologist')state.moral=Math.min(100,state.moral+5);if(key==='trainer')Object.keys(state.driverStats).forEach(attr=>{state.driverStats[attr]=Math.min(100,state.driverStats[attr]+1)});showToast(`${key.toUpperCase()} mejorado · NV ${state.staff[key]}/20`);render();return}if(type==='driver'){const key=button?.dataset.driver;if(!key)return;if((state.xp||0)<5)return showToast('No tienes suficiente XP (necesitas 5)');if(state.driverStats[key]>=100)return showToast('Este atributo ya está en 100');state.xp-=5;state.driverStats[key]++;showToast(`Atributo de piloto +1 · XP restante: ${state.xp}`);render();return}if(type==='pit'){state.racePhase='pit';render();setTimeout(()=>bindPit(),30);return}if(type==='safety'){state.scActive=!state.scActive;showToast(state.scActive?'Safety Car desplegado':'Safety Car retirado');render();return}if(type==='redflag'){state.redFlag=!state.redFlag;if(state.redFlag){showToast('Bandera roja · se conserva P5 y se reinicia la parrilla');state.racePhase='grid';state.gridPreview=true}else{state.gridPreview=false;showToast('Carrera reiniciada desde P5')}render();return}if(type==='restart'||type==='incident'){state.round=Math.min(24,state.round+1);state.racePhase=null;state.scActive=false;state.redFlag=false;state.upgradePoints+=3;state.money+=1200000;showToast('Carrera completada · +3 desarrollo · contrato pagado');render();return}if(type==='cycle'){state.raceInfo=state.raceInfo==='positions'?'tyres':state.raceInfo==='tyres'?'laps':'positions';render();return}showToast('Acción disponible durante el fin de semana')}