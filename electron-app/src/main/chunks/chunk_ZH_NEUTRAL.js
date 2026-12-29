export const ZH_NEUTRAL =
  /^(?:好|好的|嗯|呃|啊|哦|ok|okay|对|行|可以|没问题|你好|您好|哈喽|那个|谢谢|抱歉|不好意思)+$/;
const EN_LEAD = "(?:(?:hi|hello|hey|ok|okay|so|sorry|um|uh) )*";
const EN_POLITE = "(?:(?:can|could|would|will) you )?(?:please )?";
const EN_TAIL =
  "(?: (?:please|now|ok|okay|clearly|well|for me|for a moment|for a second))*";
const EN_CORES = [
  "(?:can|could) you (?:hear|see) me",
  "do you hear me",
  "can you hear me now",
  "(?:is )?my (?:audio|voice|sound|mic|microphone) (?:ok|okay|clear|working|coming through)",
  "can you see my screen",
  EN_POLITE + "share (?:your|the) screen",
  EN_POLITE + "(?:turn|switch) on (?:your )?(?:camera|video|mic|microphone)",
  EN_POLITE + "(?:turn|switch) (?:your )?(?:camera|video|mic|microphone) on",
  EN_POLITE + "unmute(?: yourself)?",
  "(?:just )?(?:one|a) (?:moment|second|sec|minute|min)",
  "(?:give me|wait|hold on|bear with me)(?: (?:a|one|just a))?(?: (?:moment|second|sec|minute|min))?",
  "(?:youre|you are) (?:on )?(?:mute|muted|breaking up|cutting out|frozen|lagging)",
  "your (?:audio|voice|sound|video|connection|internet) (?:is )?(?:breaking up|cutting out|frozen|lagging|unstable|bad|choppy|quiet|low)",
  "(?:i|we) (?:lost|cant hear|cannot hear) you",
  "(?:the )?(?:connection|network|internet) (?:is )?(?:bad|unstable|lagging|slow)",
];
export const EN_LOGISTICS = new RegExp(
  "^" + EN_LEAD + "(?:" + EN_CORES.join("|") + ")" + EN_TAIL + "$",
);
export const SUBSTANTIVE_MIN_CHARS = 5;
export const OPENER = new Set([
  "okay",
  "ok",
  "alright",
  "right",
  "yeah",
  "yes",
  "well",
  "so",
  "now",
  "um",
  "uh",
  "hmm",
  "oh",
  "great",
  "good",
  "cool",
  "and",
  "but",
]);
export const UNCOUNTED = /[.,。，！!？?\s、：:…]/g;
