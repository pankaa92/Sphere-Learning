import type { Lesson, LessonLanguage } from '../../types/lesson';
import { gpsLessonEn, gpsLessonHi } from './gpsLesson';
import { chatgptLessonEn } from './chatgptLesson';
import { internetLessonEn } from './internetLesson';
import { satellitesLessonEn } from './satellitesLesson';
import { cpuLessonEn } from './cpuLesson';
import { gravityLessonEn } from './gravityLesson';
import { agentsMcpLessonEn } from './agentsMcpLesson';
import { apiJourneyLessonEn } from './apiJourneyLesson';
import { eventDrivenLessonEn } from './eventDrivenLesson';
import { authSecurityLessonEn } from './authSecurityLesson';
import { cloudContainersLessonEn } from './cloudContainersLesson';
import { dsaAlgorithmsLessonEn } from './dsaAlgorithmsLesson';
import { ragEmbeddingsLessonEn } from './ragEmbeddingsLesson';
import { fineTuningLoraLessonEn } from './fineTuningLoraLesson';
import { shardingCapLessonEn } from './shardingCapLesson';
import { aiopsObservabilityLessonEn } from './aiopsObservabilityLesson';
import { oauthZeroTrustLessonEn } from './oauthZeroTrustLesson';
import { sdlcAdlcLessonEn } from './sdlcAdlcLesson';
import { englishCourseLessonEn } from './englishCourseLesson';
import { hindiCourseLessonEn } from './hindiCourseLesson';
import { kidsAlphabetEnLessonEn } from './kidsAlphabetEnLesson';
import { kidsAlphabetHiLessonEn } from './kidsAlphabetHiLesson';
import { mathsOperationsLessonEn } from './mathsOperationsLesson';
import { enrichLessonScenes } from './sceneEnrichments';

const HI_DEMO_MAP: Record<string, { title: string; description: string; summary: string; introduction: string }> = {
  'demo-chatgpt-works': {
    title: 'ChatGPT कैसे काम करता है',
    description: 'जानें कि लार्ज लैंग्वेज मॉडल शब्दों को टोकन में कैसे बदलते हैं और अगला शब्द कैसे चुनते हैं।',
    summary: 'टोकनाइजेशन, सेल्फ-अटेंशन और RLHF के माध्यम से ट्रांसफॉर्मर मॉडल सटीक उत्तर तैयार करते हैं।',
    introduction: 'ChatGPT पहले से लिखे उत्तरों को याद नहीं रखता, बल्कि संदर्भ के अनुसार अगले सबसे उपयुक्त टोकन की गणना करता है।',
  },
  'demo-ai-agents-mcp': {
    title: 'AI एजेंट्स और Model Context Protocol (MCP)',
    description: 'देखें कि स्वायत्त AI एजेंट ReAct लूप, टूल कॉलिंग, MCP सर्वर और वेक्टर मेमोरी से वास्तविक कार्य कैसे करते हैं।',
    summary: 'AI एजेंट LLM तर्क, मानकीकृत MCP टूल्स और वेक्टर मेमोरी को मिलाकर लाइव सिस्टम पर काम करते हैं।',
    introduction: 'साधारण चैटबॉट केवल एक उत्तर देता है, जबकि AI एजेंट योजना बनाता है, टूल्स चलाता है और परिणाम देखकर लक्ष्य पूरा करता है।',
  },
  'demo-rag-embeddings': {
    title: 'एम्बेडिंग्स, वेक्टर सर्च और RAG कैसे काम करते हैं',
    description: 'जानें कि टेक्स्ट को सिमैंटिक वेक्टर में बदलकर HNSW डेटाबेस से सटीक तथ्य कैसे निकाले जाते हैं।',
    summary: 'एम्बेडिंग्स अर्थ को संख्याओं में बदलते हैं, वेक्टर डेटाबेस सही अंश खोजता है और RAG प्रमाणित उत्तर देता है।',
    introduction: 'RAG मॉडल को लाइव दस्तावेज़ों से जोड़कर अनुमान लगाने और भ्रम (hallucination) को काफी कम करता है।',
  },
  'demo-finetuning-lora': {
    title: 'LLM फाइन-ट्यूनिंग: LoRA, QLoRA और RLHF',
    description: 'देखें कि मुख्य वज़न फ्रीज़ रखकर छोटे LoRA एडॉप्टर, 4-बिट QLoRA और DPO से मॉडल कैसे विशेषज्ञ बनते हैं।',
    summary: 'LoRA और QLoRA कम GPU मेमोरी में मॉडल को विशेषज्ञ शैली और सटीक JSON फॉर्मेट सिखाते हैं।',
    introduction: 'अरबों पैरामीटर दोबारा ट्रेन करने के बजाय, छोटे एडॉप्टर कुछ घंटों में मॉडल को किसी भी डोमेन के अनुकूल बना देते हैं।',
  },
  'demo-internet-works': {
    title: 'इंटरनेट कैसे काम करता है',
    description: 'DNS लुकअप, डेटा पैकेट स्विचिंग, समुद्री फाइबर केबल और HTTPS एन्क्रिप्शन की यात्रा समझें।',
    summary: 'DNS पता खोजता है, TCP डेटा को सुरक्षित जोड़ता है, और TLS उसे एन्क्रिप्ट रखता है।',
    introduction: 'इंटरनेट खुले प्रोटोकॉल पर काम करने वाले नेटवर्क का वैश्विक जाल है।',
  },
  'demo-api-request-journey': {
    title: 'API रिक्वेस्ट और कैशिंग की पूरी यात्रा',
    description: 'एक क्लिक से API गेटवे, रेट लिमिटिंग, लोड बैलेंसर, Redis कैश और डेटाबेस तक की पूरी यात्रा देखें।',
    summary: 'API गेटवे सुरक्षा संभालता है, लोड बैलेंसर ट्रैफ़िक बांटता है और Redis कैश मिलीसेकंड में उत्तर देता है।',
    introduction: 'हर ऐप क्लिक बैकएंड सेवाओं, कैश मेमोरी और डेटाबेस के बीच एक तेज़ रिले दौड़ शुरू करता है।',
  },
  'demo-sharding-cap': {
    title: 'डेटाबेस शार्डिंग, रेप्लिकेशन और CAP थ्योरम',
    description: 'प्राइमरी-रेप्लिका स्केलिंग, हॉरिजॉन्टल शार्डिंग, कंसिस्टेंट हैशिंग और नेटवर्क विभाजन के CAP नियम समझें।',
    summary: 'रेप्लिकेशन पढ़ने की गति बढ़ाता है, शार्डिंग लिखने की क्षमता बांटती है और CAP थ्योरम CP बनाम AP निर्णय सिखाता है।',
    introduction: 'विशाल वैश्विक ऐप्स एक सर्वर की सीमा पार करने के लिए डेटा को कई नोड्स और शार्ड्स में बांटते हैं।',
  },
  'demo-event-driven-queues': {
    title: 'इवेंट-ड्रिवन आर्किटेक्चर और मैसेज क्यू',
    description: 'जानें कि प्रोड्यूसर, मैसेज ब्रोकर, कंज़्यूमर ग्रुप और डेड-लेटर क्यू भारी ट्रैफ़िक में सिस्टम को कैसे स्थिर रखते हैं।',
    summary: 'मैसेज क्यू ट्रैफ़िक स्पाइक को संभालकर बैकग्राउंड वर्कर को विश्वसनीय प्रोसेसिंग की क्षमता देते हैं।',
    introduction: 'अचानक भारी ट्रैफ़िक आने पर डायरेक्ट कॉल टूट सकते हैं, लेकिन मैसेज क्यू काम को सुरक्षित कतार में संभालते हैं।',
  },
  'demo-auth-jwt-security': {
    title: 'ऑथेंटिकेशन, MFA और JWT सुरक्षा',
    description: 'पहचान सत्यापन, मल्टी-फैक्टर सुरक्षा, हस्ताक्षरित JWT टोकन, RBAC और 401 बनाम 403 नियम समझें।',
    summary: 'सॉल्टेड हैश और MFA पहचान प्रमाणित करते हैं, जबकि हस्ताक्षरित JWT टोकन सुरक्षित अनुमतियाँ ले जाते हैं।',
    introduction: 'हर सुरक्षित ऐप पहले यह जांचता है कि आप कौन हैं (Authentication) और फिर यह कि आप क्या कर सकते हैं (Authorization)।',
  },
  'demo-oauth-zerotrust': {
    title: 'ज़ीरो-ट्रस्ट सुरक्षा, OAuth 2.0 और OpenID Connect',
    description: 'PKCE साइन-इन, OIDC आईडी टोकन, mTLS माइक्रोसर्विस सत्यापन और ज़ीरो-ट्रस्ट नीतियाँ समझें।',
    summary: 'OAuth 2.0 अनुमति देता है, OIDC पहचान प्रमाणित करता है और ज़ीरो-ट्रस्ट हर अनुरोध की जांच करता है।',
    introduction: 'आधुनिक क्लाउड सुरक्षा बिना पासवर्ड साझा किए सुरक्षित टोकन और दो-तरफ़ा प्रमाणपत्रों पर आधारित है।',
  },
  'demo-cloud-kubernetes': {
    title: 'क्लाउड कंप्यूटिंग, कंटेनर और CI/CD पाइपलाइन',
    description: 'वर्चुअल मशीन बनाम कंटेनर, Kubernetes सेल्फ-हीलिंग और स्वचालित CI/CD रोलआउट समझें।',
    summary: 'कंटेनर कोड को एकसमान बनाते हैं, Kubernetes क्लस्टर की सेहत बनाए रखता है और CI/CD सुरक्षित रिलीज़ करता है।',
    introduction: 'आधुनिक क्लाउड सिस्टम कंटेनर इमेज और स्वचालित पाइपलाइन से शून्य डाउनटाइम के साथ अपडेट होते हैं।',
  },
  'demo-aiops-observability': {
    title: 'AIOps, डिस्ट्रीब्यूटेड ट्रेसिंग और सेल्फ-हीलिंग सिस्टम',
    description: 'OpenTelemetry मेट्रिक्स, लॉग्स और ट्रेस से आउटेज की जड़ खोजना व स्वचालित रिकवरी समझें।',
    summary: 'AIOps शोरगुल वाले अलर्ट को एक मूल कारण में जोड़ता है और सर्किट ब्रेकर से सेवाएं सुरक्षित रखता है।',
    introduction: 'बड़े क्लाउड सिस्टम में सैकड़ों अलर्ट आने पर ऑब्ज़र्वेबिलिटी और AIOps सेकंडों में समाधान दिखाते हैं।',
  },
  'demo-dsa-algorithms': {
    title: 'डेटा स्ट्रक्चर और एल्गोरिदम की कार्यप्रणाली',
    description: 'Big-O स्केलिंग, हैश टेबल O(1), बाइनरी सर्च, ट्राइ (Trie) और ग्राफ़ शॉर्टेस्ट-पाथ को विज़ुअली समझें।',
    summary: 'सही डेटा स्ट्रक्चर चुनने से करोड़ों रिकॉर्ड की खोज भी मिलीसेकंड में पूरी हो जाती है।',
    introduction: 'हर तेज़ सर्च बार, मैप्स रूट और सोशल फ़ीड के पीछे हैश, ट्री और ग्राफ़ एल्गोरिदम काम करते हैं।',
  },
  'demo-sdlc-adlc': {
    title: 'SDLC बनाम ADLC: AI-नेटिव सॉफ्टवेयर इंजीनियरिंग',
    description: 'पारंपरिक कोड बनाम संभाव्य AI एजेंट्स, गोल्डन ईवैल (Evals), गार्डरेल्स और शैडो रोलआउट समझें।',
    summary: 'ADLC में प्रॉम्प्ट वर्जनिंग, गोल्डन टेस्ट ईवैल्स और कड़े कोड गार्डरेल्स AI की गुणवत्ता बनाए रखते हैं।',
    introduction: 'AI एजेंट पारंपरिक कोड से अलग व्यवहार करते हैं, इसलिए उनकी जांच के लिए निरंतर ईवैल और फीडबैक चक्र ज़रूरी हैं।',
  },
  'demo-satellites-communicate': {
    title: 'उपग्रह संवाद कैसे करते हैं',
    description: 'ऑर्बिटल एंटेना, रेडियो बैंड, ट्रांसपोंडर और LEO बनाम GEO उपग्रहों की कार्यप्रणाली सीखें।',
    summary: 'उपग्रह अंतरिक्ष में माइक्रोवेव रिले स्टेशन की तरह काम करके पूरी पृथ्वी को जोड़ते हैं।',
    introduction: 'कम्युनिकेशन सैटेलाइट पृथ्वी से कमजोर सिग्नल लेकर उन्हें बढ़ाते हैं और वापस धरती पर भेजते हैं।',
  },
  'demo-cpu-works': {
    title: 'CPU कैसे काम करता है',
    description: 'ट्रांजिस्टर, लॉजिक गेट, रजिस्टर, कैश मेमोरी और Fetch-Decode-Execute चक्र को समझें।',
    summary: 'अरबों सूक्ष्म ट्रांजिस्टर मिलकर प्रति सेकंड अरबों बाइनरी निर्देश पूरे करते हैं।',
    introduction: 'सेंट्रल प्रोसेसिंग यूनिट (CPU) हर कंप्यूटर और स्मार्टफोन का मुख्य गणना इंजन है।',
  },
  'demo-gravity-orbits': {
    title: 'गुरुत्वाकर्षण और कक्षाएँ कैसे काम करती हैं',
    description: 'स्पेसटाइम वक्रता, फ्री-फॉल कक्षाएँ और सौर मंडल की ग्रहीय गति को 3D में देखें।',
    summary: 'द्रव्यमान स्पेसटाइम को मोड़ता है और आगे की गति ग्रहों व उपग्रहों को कक्षा में रखती है।',
    introduction: 'अंतरिक्ष यात्री इसलिए तैरते हैं क्योंकि वे पृथ्वी के चारों ओर निरंतर फ्री-फॉल में रहते हैं।',
  },
  'demo-english-language-course': {
    title: 'अंग्रेज़ी भाषा संपूर्ण पाठ्यक्रम (English Complete Course)',
    description: 'फ़ोनिक्स, स्वर-व्यंजन, 8 पार्ट्स ऑफ़ स्पीच, SVO वाक्य संरचना, 12 काल (Tenses) और रोज़मर्रा की बातचीत सीखें।',
    summary: 'स्पष्ट ध्वनि विज्ञान, SVO वाक्य क्रम और सही काल (Tense) से अंग्रेज़ी बोलना और लिखना आसान हो जाता है।',
    introduction: 'इस विज़ुअल कोर्स में ध्वनि, व्याकरण और धाराप्रवाह अंग्रेज़ी बोलने के सभी प्रमुख नियम सरल चित्रों से समझें।',
  },
  'demo-hindi-language-course': {
    title: 'हिंदी भाषा संपूर्ण पाठ्यक्रम (Hindi Complete Course)',
    description: 'देवनागरी लिपि, स्वर-व्यंजन, मात्राएँ, SOV वाक्य क्रम (कर्ता+कर्म+क्रिया), लिंग-कारक और विनम्र संवाद सीखें।',
    summary: 'तार्किक देवनागरी लिपि, मात्रा ज्ञान और कर्ता-कर्म-क्रिया क्रम से शुद्ध हिंदी पढ़ना, लिखना और बोलना सीखें।',
    introduction: 'हिंदी की देवनागरी लिपि पूर्णतः ध्वन्यात्मक है—जैसा बोला जाता है, वैसा ही लिखा जाता है।',
  },
  'demo-kids-a-to-z-alphabets': {
    title: 'बच्चों के लिए A से Z अक्षर (ध्वनि और आकार)',
    description: 'बच्चों के लिए मज़ेदार विज़ुअल कोर्स: 5 स्वर (A, E, I, O, U), पूरे 26 अक्षर A से Z, छोटे-बड़े अक्षर और शब्द जोड़ना सीखें।',
    summary: 'हर अक्षर के आकार, आवाज़ और चित्र शब्द को टैप करके बच्चे खेल-खेल में पढ़ना शुरू कर सकते हैं।',
    introduction: 'आइए रंग-बिरंगे अक्षर कार्ड्स के साथ A for Apple से लेकर Z for Zebra तक पूरी वर्णमाला सीखें!',
  },
  'demo-kids-hindi-alphabets': {
    title: 'बच्चों के लिए संपूर्ण हिंदी वर्णमाला (अ से ज्ञ तक)',
    description: 'सभी 13 स्वर (अ–अः), सभी व्यंजन (क–ज्ञ), मात्राओं का जादू और पहले शब्द (कमल, घर) चित्रों के साथ सीखें।',
    summary: 'अ से अनार से लेकर ज्ञ से ज्ञानी तक पूरी हिंदी वर्णमाला और मात्राएँ बच्चों के लिए इंटरैक्टिव कार्ड्स में।',
    introduction: 'आइए हिंदी के सभी स्वर, व्यंजन और मात्राओं को बोलकर और टैप करके आसान तरीके से सीखें!',
  },
  'demo-maths-operations': {
    title: 'गणित कैसे काम करता है: जोड़, घटाना, गुणा और भाग',
    description: 'स्थानीय मान (Place Value), जोड़ (+), घटाना (−), गुणा (×), भाग (÷) और BODMAS नियम को विज़ुअल ब्लॉक्स से समझें।',
    summary: 'जोड़ मिलाता है, घटाना अलग करता है, गुणा समान समूह जोड़ता है और भाग बराबर बांटता है।',
    introduction: 'संख्या रेखा, रंगीन ब्लॉक्स और समूहों की मदद से गणित के चारों मुख्य नियम पहली बार में ही स्पष्ट समझें।',
  },
};

export const DEMO_LESSONS: Lesson[] = [
  agentsMcpLessonEn,
  ragEmbeddingsLessonEn,
  chatgptLessonEn,
  fineTuningLoraLessonEn,
  apiJourneyLessonEn,
  shardingCapLessonEn,
  eventDrivenLessonEn,
  authSecurityLessonEn,
  oauthZeroTrustLessonEn,
  cloudContainersLessonEn,
  aiopsObservabilityLessonEn,
  dsaAlgorithmsLessonEn,
  sdlcAdlcLessonEn,
  internetLessonEn,
  gpsLessonEn,
  satellitesLessonEn,
  cpuLessonEn,
  gravityLessonEn,
  englishCourseLessonEn,
  hindiCourseLessonEn,
  kidsAlphabetEnLessonEn,
  kidsAlphabetHiLessonEn,
  mathsOperationsLessonEn,
].map((lesson) => enrichLessonScenes(lesson, 'en'));

export function localizeDemoLesson(lesson: Lesson, language: LessonLanguage): Lesson {
  if (language === 'en' || !lesson.isDemo) return enrichLessonScenes(lesson, 'en');
  if (lesson.id === 'demo-gps-works') return enrichLessonScenes(gpsLessonHi, 'hi');

  const hiOverride = HI_DEMO_MAP[lesson.id];
  if (!hiOverride) return enrichLessonScenes(lesson, language);

  return enrichLessonScenes(
    {
      ...lesson,
      language: 'hi',
      title: hiOverride.title,
      description: hiOverride.description,
      summary: hiOverride.summary,
      introduction: hiOverride.introduction,
    },
    'hi',
  );
}

export function getDemoLessonById(id: string, language: LessonLanguage = 'en'): Lesson | undefined {
  if (id === 'demo-gps-works-hi') return enrichLessonScenes(gpsLessonHi, 'hi');
  const found = DEMO_LESSONS.find((l) => l.id === id);
  if (!found) return undefined;
  return localizeDemoLesson(found, language);
}
