/* The favored option strategy for a reading, from the Option Comments Library:
   half zone of the 90-day reading, then whether the 10-day reading rose (on the way down) or fell (on the way up). */
window.STRATEGY=(function(){
 var S={'1B':['Buy Calls','Buy/Write'],'1T':['Buy/Write','Buy/Write'],
  '2B':['Bull Spreads','Buy/Write'],'2T':['Bull Spreads','Buy/Write'],
  '3B':['Bull Spreads','Write Straddles/Combos'],'3T':['Bull Spreads','Write Straddles/Combos'],
  '4B':['Bull Spreads','Write Straddles/Combos'],'4T':['Bear Spreads','Write Straddles/Combos'],
  '5B':['Buy Protective Puts','Overwrite'],'5T':['Bear Spreads','Buy Protective Puts'],
  '6B':['Buy Protective Puts','Overwrite'],'6T':['Buy Puts','Buy Puts']};
 function half(r){return r>=67?'1'+(r<=82?'T':'B'):r>=34?'2'+(r<=49?'T':'B'):r>0?'3'+(r<=15?'T':'B'):r>-34?'4'+(r<=-16?'T':'B'):r>-67?'5'+(r<=-50?'T':'B'):'6'+(r<=-83?'T':'B')}
 /* ir90 today, then the list of 10-day readings ending today */
 return function(ir90,b){var i=b.length-1;while(i>0&&b[i]===b[i-1])i--;var down=i>0&&b[i]>b[i-1];return S[half(ir90)][down?1:0]};
})();
