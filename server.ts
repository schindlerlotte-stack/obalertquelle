import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialize Gemini client to avoid crash if API key is missing during startup or initial deployment
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
      throw new Error("GEMINI_API_KEY is not configured or holds a placeholder. Please configure your API key in 'Settings > Secrets' on Google AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function generateContentWithRetry(
  ai: GoogleGenAI,
  contents: any,
  config: any,
  retriesLeft = 3,
  delayMs = 1500
): Promise<any> {
  const modelsToTry = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];
  let lastError: any = null;

  for (const modelName of modelsToTry) {
    let attempt = 0;
    while (attempt < retriesLeft) {
      try {
        console.log(`[Gemini API Info] Requesting model "${modelName}" (Attempt ${attempt + 1})`);
        const response = await ai.models.generateContent({
          model: modelName,
          contents,
          config,
        });
        return response;
      } catch (err: any) {
        lastError = err;
        console.warn(`[Gemini API Warning] Model "${modelName}" failed on attempt ${attempt + 1}:`, err.message || err);

        const errMsg = (err.message || "").toLowerCase();
        // If it is a persistent invalid API key issue, bubble immediately
        if (errMsg.includes("key is not valid") || errMsg.includes("invalid key") || errMsg.includes("not found")) {
          throw err;
        }

        attempt++;
        if (attempt < retriesLeft) {
          await new Promise((resolve) => setTimeout(resolve, delayMs * attempt));
        }
      }
    }
  }

  throw lastError || new Error("All candidate models and retries failed to complete analysis.");
}

function getFallbackWaitSteps(type: "bleeding" | "convulsions" | "unconscious" | "general", langCode: string) {
  const engSteps = {
    bleeding: [
      { id: "lie-flat", text: "Maintain complete physical rest in a flat recumbent position with hips slightly elevated (Trendelenburg position) to optimize maternal cardiac output and preserve uterine blood flow.", iconName: "ArrowLeftCircle" },
      { id: "no-exams", text: "Perform strict pelvic rest: do NOT perform any digital vaginal examinations as this may disturb placenta placement (e.g., placenta praevia) and exacerbate hemorrhage.", iconName: "AlertCircle" },
      { id: "save-cloth", text: "Quantify blood loss clinically: preserve all saturated pads, cloths, or garments in a secure, clean container for immediate medical evaluation and diagnostic examination.", iconName: "Eye" },
      { id: "stay-warm", text: "Apply external thermal support with warm blankets to prevent hypothermia; maintaining core temperature is critical to avoid coagulopathy (the lethal triad of hemorrhage, hypothermia, and acidosis).", iconName: "Heart" }
    ],
    convulsions: [
      { id: "left-side", text: "Position the patient securely in left lateral recumbency (left side) to facilitate maximum maternal-fetal hemodynamics and alleviate inferior vena cava compression.", iconName: "ArrowLeftCircle" },
      { id: "dark-quiet", text: "Maintain a strict stimulus-free environment: minimize auditory and visual inputs by dimming lights and keeping the room quiet, as sensory stimulation can lower the seizure threshold and precipitate further tonic-clonic fits.", iconName: "Sun" },
      { id: "no-swallow", text: "Enforce absolute nil by mouth (NPO) status. Do NOT insert liquids or tablets to prevent catastrophic pulmonary aspiration pneumonia during or following a seizure.", iconName: "AlertCircle" },
      { id: "safety-prep", text: "Set up immediate stabilization resources: ensure clear airway passage, protect the maternal head from physical trauma using soft pillows, and prepare medical kit elements (such as magnesium sulfate, if authorized).", iconName: "Heart" }
    ],
    unconscious: [
      { id: "airway", text: "Establish and maintain a secure recovery position in left lateral recumbency to clear airway secretions and prevent tongue obstruction.", iconName: "ArrowLeftCircle" },
      { id: "vital-checks", text: "Vigilantly monitor airway, breathing rhythm, and pulse every 10–15 minutes, scanning simultaneously for silent intra-abdominal or vaginal hemorrhage.", iconName: "Eye" },
      { id: "npo-strict", text: "strictly enforce NPO (nothing by mouth); do not administer water, herbal concoctions, or medications since impaired larynx reflexes pose high hazard of aspiration.", iconName: "AlertCircle" },
      { id: "go-now", text: "Ready priority medical transport immediately. Keep the patient in a horizontal position with thermal protection during ambulance transit.", iconName: "Truck" }
    ],
    general: [
      { id: "lie-left-side", text: "Secure maternal left lateral recumbency to optimize maternal-fetal blood flow and support placental/uterine artery perfusion.", iconName: "ArrowLeftCircle" },
      { id: "vital-mon", text: "Monitor gestational status parameters: record blood pressure, pulse, and fetal heart rate (using a Doppler or Pinard fetoscope if available) to establish baseline values.", iconName: "Eye" },
      { id: "rest-kicks", text: "Advise maternal physical rest in a calm, stress-reduced setting, avoiding extraneous physical exertion while tracking fetal kick frequency over a 2-hour timeframe.", iconName: "Sun" },
      { id: "midwife-comms", text: "Maintain local communication with sub-centers and secure pathways for priority transport in the event of emergency danger signs arising.", iconName: "Truck" }
    ]
  };
  
  const hiSteps = {
    bleeding: [
      { id: "lie-flat", text: "गर्भाशय में रक्त प्रवाह को सुचारू बनाए रखने और कार्डियक आउटपुट को संतुलित करने के लिए मरीज को पीठ के बल लिटाएं और कूल्हों को थोड़ा ऊंचा रखें (ट्रेंडलेनबर्ग पोजीशन)।", iconName: "ArrowLeftCircle" },
      { id: "no-exams", text: "विशेष ध्यान दें: योनि मार्ग की कोई भी मैनुअल या उंगली द्वारा जांच (डिजिटल वेजाइनल एग्जामिनेशन) बिल्कुल न करें, इससे प्लेसेंटा को नुकसान पहुंच सकता है और रक्तस्राव बढ़ सकता है।।", iconName: "AlertCircle" },
      { id: "save-cloth", text: "रक्त की मात्रा मापने के लिए सभी खून से सने कपड़े, पैड या तौलियों को एक सुरक्षित स्थान पर इकट्ठा करें ताकि अस्पताल में चिकित्सक उनका सही मूल्यांकन कर सकें।", iconName: "Eye" },
      { id: "stay-warm", text: "शरीर के तापमान को बनाए रखने और हाइपोथर्मिया (अंगों के ठंडा पड़ने की स्थिति) से खून के थक्के न जमने की समस्या (कोआगुलोपैथी) को रोकने के लिए मरीज को मोटे कंबल से गर्म रखें।", iconName: "Heart" }
    ],
    convulsions: [
      { id: "left-side", text: "मरीज को तुरंत बाईं करवट (लेफ्ट लेटरल पोजीशन) पर लेटाएं ताकि गर्भाशय की ओर रक्त संचार अधिकतम हो और मुख्य नस (इन्फीरियर वेना कावा) पर दबाव कम हो सके।", iconName: "ArrowLeftCircle" },
      { id: "dark-quiet", text: "कमरे में प्रकाश और शोर को न्यूनतम करें; शांत और अंधेरा वातावरण दौरों की आवृत्ति को कम करता है क्योंकि संवेदी उत्तेजना से एक्लेम्पसिया के झटके बढ़ सकते हैं।", iconName: "Sun" },
      { id: "no-swallow", text: "मरीज के मुंह में पानी, दवाई या अन्य कोई तरल पदार्थ बिल्कुल न डालें (NPO); होश न होने पर फेफड़ों में एस्पिरेशन निमोनिया का गंभीर खतरा रहता है।", iconName: "AlertCircle" },
      { id: "safety-prep", text: "मरीज के सिर को मुलायम कपड़े या तकिये से सुरक्षित करें ताकि झटके के दौरान चोट न लगे, और वायुमार्ग को साफ रखें। मैग्नीशियम सल्फेट किट को आपातकालीन प्रयोग के लिए तैयार करें।", iconName: "Heart" }
    ],
    unconscious: [
      { id: "airway", text: "सांस नली (एयरवे) को साफ रखने और जीभ के पीछे गिरने से रोकने के लिए मरीज को तुरंत बाईं करवट (रिकवरी पोजीशन) में लेटाएं।", iconName: "ArrowLeftCircle" },
      { id: "vital-checks", text: "हर 10-15 मिनट में मरीज की सांस की गति, नाड़ी (पल्स) और योनि से होने वाले अदृश्य/छिपे रक्तस्राव की गंभीरता की निरंतर निगरानी करें।", iconName: "Eye" },
      { id: "npo-strict", text: "मुंह के जरिए कुछ भी देने का प्रयास बिल्कुल न करें; निगलने के रिफ्लेक्स बंद होने के कारण तरल पदार्थ सीधे फेफड़ों में जाने का घातक खतरा रहता है।", iconName: "AlertCircle" },
      { id: "go-now", text: "मरीज को बिना समय गंवाए नजदीकी आपातकालीन केंद्र ले जाने के लिए वाहन तैयार करें। वाहन में ले जाते समय मरीज को लेटी हुई अवस्था में गर्म रखें।", iconName: "Truck" }
    ],
    general: [
      { id: "lie-left-side", text: "गर्भाशय और बच्चे तक ऑक्सीजन एवं रक्त प्रवाह को बढ़ाने के लिए मरीज को बाईं करवट पर विश्राम करने की सलाह दें।", iconName: "ArrowLeftCircle" },
      { id: "vital-mon", text: "मरीज के प्राथमिक स्वास्थ्य संकेतों को रिकॉर्ड करें: यदि उपलब्ध हो तो रक्तचाप (बीपी), नाड़ी और डोपलर या पिनार्ड फिटोस्कोप से भ्रूण के दिल की धड़कन मापें।", iconName: "Eye" },
      { id: "rest-kicks", text: "मरीज को शांत और तनावमुक्त वातावरण में रखें। उनसे भ्रूण की गतिविधि (किक काउंट) को 2 घंटे की अवधि में ट्रैक करने को कहें।", iconName: "Sun" },
      { id: "midwife-comms", text: "नजदीकी रेफ़रल केंद्र के साथ संपर्क स्थापित करें ताकि किसी भी खतरे के संकेत (डेंजर साइन) के शुरू होते ही त्वरित आपातकालीन परिवहन सुनिश्चित किया जा सके।", iconName: "Truck" }
    ]
  };

  const swSteps = {
    bleeding: [
      { id: "lie-flat", text: "Mweke mgonjwa alale chali akionyesha nyonga zikiwa zimeinuliwa kidogo ili kuboresha usambazaji wa damu kwenye mji wa mimba (uterus perfusion).", iconName: "ArrowLeftCircle" },
      { id: "no-exams", text: "Usiingize vidole au kifaa chochote ukeni ili kuzuia kuharakisha kuvuja kwa damu au kuharibu plasenta (placenta praevia).", iconName: "AlertCircle" },
      { id: "save-cloth", text: "Kusanya na uhifadhi pedi, vitambaa, na nguo zote zilizolowa damu ili kuwasaidia madaktari kukadiria kwa usahihi kiasi cha damu kilichopotea.", iconName: "Eye" },
      { id: "stay-warm", text: "Mfunike mgonjwa kwa blanketi nzito ili kudumisha joto la mwili; kuzuia baridi kali (hypothermia) husaidia damu kuganda vizuri na kuzuia mshtuko wa kisukari (coagulopathy).", iconName: "Heart" }
    ],
    convulsions: [
      { id: "left-side", text: "Mlaze mgonjwa kwa upande wa kushoto (left lateral recumbency) ili kuruhusu mzunguko mzuri wa damu kwenda kwa mtoto na kupunguza shinikizo kwenye mshipa mkuu wa damu.", iconName: "ArrowLeftCircle" },
      { id: "dark-quiet", text: "Weka chumba kikiwa na utulivu na giza lisilo na kelele; mwanga mkali na kelele huchochea au kuongeza makali ya degedege ya kifafa cha mimba.", iconName: "Sun" },
      { id: "no-swallow", text: "Usimpe mgonjwa kitu chochote anywe wala kumeza ukiwa umemnyima chakula kwa mdomo (NPO) ili kuzuia uji wa tumbo kuingia kwenye mapafu wakati wa kifafa.", iconName: "AlertCircle" },
      { id: "safety-prep", text: "Linda kichwa cha mgonjwa kwa mito miepesi dhidi ya majeraha na uweke tayari dawa za dharura kama Magnesium Sulfate ikiwa una kibali cha kutoa.", iconName: "Heart" }
    ],
    unconscious: [
      { id: "airway", text: "Mlaze mgonjwa haraka kwa ubavu wa kushoto (recovery position) ili kuzuia ulimi kuziba njia ya hewa na kurahisisha mate kutoka.", iconName: "ArrowLeftCircle" },
      { id: "vital-checks", text: "Chunguza mapigo ya moyo, kasi ya kupumua, na uwepo wa damu ya siri ukeni kila baada ya dakika 10 hadi 15 mfululizo.", iconName: "Eye" },
      { id: "npo-strict", text: "Usimpe kinywaji au dawa yoyote kwa mdomo kwa sababu misuli ya koo haifanyi kazi, hivyo kuna hatari kubwa ya vitu kuingia kwenye mapafu.", iconName: "AlertCircle" },
      { id: "go-now", text: "Andaa usafiri wa dharura wa haraka kwenda hospitali ya rufaa huku mgonjwa akiwa amelazwa na kulindwa dhidi ya baridi wakati wa safari.", iconName: "Truck" }
    ],
    general: [
      { id: "lie-left-side", text: "Msaidie mama alalie ubavu wa kushoto ili kuboresha mtiririko wa damu kwenye plasenta na mfumo mzima wa uzazi.", iconName: "ArrowLeftCircle" },
      { id: "vital-mon", text: "Chunguza na uandike viashiria vya afya kama shinikizo la damu, mapigo ya moyo, na mapigo ya moyo wa mtoto kwa kutumia fetoscope au Doppler ikiwa vipo.", iconName: "Eye" },
      { id: "rest-kicks", text: "Hamasisha mama kupumzika katika mazingira tulivu yasiyo na msongo wa maalumu na kufuatilia mienendo ya mtoto kwa masaa mawili.", iconName: "Sun" },
      { id: "midwife-comms", text: "Wasiliana na kituo kikuu cha afya ili kujiandaa na usafiri wa haraka iwapo mtatokea mabadiliko dharura yoyote.", iconName: "Truck" }
    ]
  };

  const esSteps = {
    bleeding: [
      { id: "lie-flat", text: "Mantener a la paciente en reposo físico absoluto en posición de decúbito supino con la pelvis ligeramente elevada (posición de Trendelenburg) para optimizar el gasto cardíaco y preservar el flujo sanguíneo uterino.", iconName: "ArrowLeftCircle" },
      { id: "no-exams", text: "Reposo pélvico estricto: NO realizar tactos vaginales digitales ni manipulaciones internas, ya que esto podría desprender la placenta y exacerbar la hemorragia.", iconName: "AlertCircle" },
      { id: "save-cloth", text: "Cuantificar clínicamente la pérdida hemática: conservar todos los apósitos, telas y prendas saturadas de sangre en un contenedor limpio para su evaluación y análisis clínico en el hospital.", iconName: "Eye" },
      { id: "stay-warm", text: "Proporcionar soporte térmico externo con mantas abrigadas para evitar la hipotermia; mantener la temperatura corporal es crucial para prevenir la coagulopatía (la tríada letal del trauma: hipotermia, acidosis y coagulopatía).", iconName: "Heart" }
    ],
    convulsions: [
      { id: "left-side", text: "Colocar firmemente a la paciente en decúbito lateral izquierdo para facilitar la hemodinámica materno-fetal y aliviar la compresión de la vena cava inferior.", iconName: "ArrowLeftCircle" },
      { id: "dark-quiet", text: "Mantener un entorno estrictamente libre de estímulos: minimizar la luz y el ruido ambiental, ya que los estímulos sensoriales reducen el umbral convulsivo y pueden desencadenar crisis tónico-clónicas adicionales.", iconName: "Sun" },
      { id: "no-swallow", text: "Establecer estado estricto de nada por vía oral (NPO). No administrar líquidos o medicamentos por la boca para evitar la broncoaspiración de contenido gástrico hacia los pulmones.", iconName: "AlertCircle" },
      { id: "safety-prep", text: "Asegurar la vía aérea, proteger la cabeza de la paciente de traumatismos físicos usando almohadas suaves y preparar los insumos de estabilización (incluyendo sulfato de magnesio, si está autorizado y disponible).", iconName: "Heart" }
    ],
    unconscious: [
      { id: "airway", text: "Establecer de inmediato la posición de recuperación en decúbito lateral izquierdo para asegurar la permeabilidad de la vía aérea y evitar la obstrucción por la lengua.", iconName: "ArrowLeftCircle" },
      { id: "vital-checks", text: "Monitorear constantemente la respiración, la frecuencia cardíaca y verificar la presencia de sangrado vaginal silencioso u oculto cada 10-15 minutos.", iconName: "Eye" },
      { id: "npo-strict", text: "Mantener estrictamente nada por vía oral (NPO); no intente administrar agua o medicamentos dada la ausencia de reflejos protectores de la vía aérea (alto riesgo de neumonía por aspiración).", iconName: "AlertCircle" },
      { id: "go-now", text: "Coordinar urgentemente el traslado médico prioritario. Mantener a la paciente en posición horizontal y abrigada durante el transporte.", iconName: "Truck" }
    ],
    general: [
      { id: "lie-left-side", text: "Fomentar el reposo materno en decúbito lateral izquierdo para optimizar el flujo sanguíneo uteroplacentario y mejorar la oxigenación fetal.", iconName: "ArrowLeftCircle" },
      { id: "vital-mon", text: "Monitorear y registrar los signos vitales basales: frecuencia cardíaca, presión arterial y la frecuencia cardíaca fetal (utilizando un estetoscopio de Pinard o Doppler si están disponibles).", iconName: "Eye" },
      { id: "rest-kicks", text: "Instruir a la madre a descansar en un entorno silencioso y libre de estrés, monitoreando el conteo de movimientos fetales durante un período de 2 horas.", iconName: "Sun" },
      { id: "midwife-comms", text: "Establecer contacto previo con el centro de salud de referencia para asegurar vías de transporte rápido en caso de presentarse signos de alarma obstétrica.", iconName: "Truck" }
    ]
  };
  
  if (langCode === "hi") return hiSteps[type] || hiSteps.general;
  if (langCode === "sw") return swSteps[type] || swSteps.general;
  if (langCode === "es") return esSteps[type] || esSteps.general;
  return engSteps[type] || engSteps.general;
}

const defaultQuestions: Record<string, string> = {
  en: "Could you please describe the symptoms in more detail, such as whether you have any severe pain, bleeding, headache, or fever?",
  hi: "क्या आप लक्षणों के बारे में विस्तार से बता सकती हैं, जैसे कि क्या आपको कोई गंभीर दर्द, रक्तस्राव, सिरदर्द या बुखार है?",
  sw: "Je, unaweza kueleza dalili hizi kwa undani zaidi, kama vile kama una maumivu makali, kutokwa na damu, maumivu ya kichwa, au homa?",
  es: "¿Podría describir los síntomas con más detalle, como si tiene algún dolor intenso, sangrado, dolor de cabeza o fiebre?",
  fr: "Pourriez-vous décrire les symptômes plus en détail, par exemple si vous avez des douleurs intenses, des saignements, des maux de tête ou de la fièvre ?",
  pt: "Poderia descrever os sintomas com mais detalhes, como se tem alguma dor forte, sangramento, dor de cabeça ou febre?",
  bn: "আপনি কি লক্ষণগুলি আরও বিস্তারিতভাবে বর্ণনা করতে পারেন, যেমন আপনার কোনো তীব্র ব্যথা, রক্তপাত, মাথাব্যथा বা জ্বর আছে কি না?",
  ar: "هل يمكنك وصف الأعراض بمزيد من التفصيل، مثل ما إذا كان لديك أي ألم شديد، أو نزيف، أو صداع، أو حمى؟",
  te: "దయచేసి లక్షణాలను మరింత వివరంగా వివరించగలరా, అంటే మీకు ఏదైనా తీవ్రమైన నొప్పి, రక్తస్రావం, తలనొప్పి లేదా జ్వరం ఉందా?",
  vi: "Bạn có thể mô tả chi tiết hơn về các triệu chứng không, chẳng hạn như bạn có bị đau dữ dội, chảy máu, đau đầu hoặc sốt không?",
  tr: "Lütfen semptomları daha ayrıntılı olarak açıklayabilir misiniz; ağrı, kanama, baş ağrısı veya ateş gibi belirtiler var mı?",
  ur: "کیا آپ علامات کی مزید تفصیل بتا سکتی ہیں، جیسے کہ کیا آپ को कोई शदीद दर्द, ख़ून बहना, सरदर्द या बुख़ार है?",
  mr: "कृपया लक्षणांचे अधिक तपशीलात वर्णन करू शकता का, जसे की तुम्हाला काही तीव्र वेदना, रक्तस्त्राव, डोकेदुखी किंवा ताप आहे का?",
  ta: "அறிகுறிகளை இன்னும் விரிவாக விவரிக்க முடியுமா, அதாவது உங்களுக்கு ஏதேனும் கடுமையான வலி, இரத்தப்போக்கு, தலைவலி அல்லது காய்ச்சல் உள்ளதா?",
  ha: "Za ku iya bayyana alamomin dalla-dalla, kamar ko kuna da wani babban ciwo, zubar jini, ciwon kai, ko zazzabi?"
};

const defaultReasons: Record<string, string> = {
  en: "Refer urgently — when something is unclear or unusual in pregnancy, it is safer to be checked by a health worker,",
  hi: "तुरंत अस्पताल रेफर करें — जब गर्भावस्था में कुछ अस्पष्ट या असामान्य हो, तो स्वास्थ्य कार्यकर्ता द्वारा जांच कराना अधिक सुरक्षित है,",
  sw: "Ruhusu rufaa haraka — jambo likiwa halieleweki au si la kawaida katika ujauzito, ni salama zaidi kukaguliwa na mfanyakazi wa afya,",
  es: "Remitir urgentemente — cuando algo no está claro o es inusual en el embarazo, es más seguro ser examinada por un trabajador de la salud,",
  fr: "Référer d'urgence — lorsque quelque chose n'est pas clair ou est inhabituel pendant la grossesse, il est plus sûr d'être examinée par un professionnel de la santé,",
  pt: "Encaminhar com urgência — quando algo não está claro ou é incomum na gravidez, é mais seguro ser avaliada por un profissional de saúde,",
  bn: "জরুরী স্থানান্তর করুন — গর্ভাবস্থায় কোনো কিছু অস্পষ্ট বা অস্বাভাবিক হলে, স্বাস্থ্যকর্মী দ্বারা পরীক্ষা করানো নিরাপদ,",
  ar: "يحال للمستشفى عاجلا — عندما يكون هناك شيء غير واضح أو غير عادي في الحمل، فمن الأسلم أن يتم فحصك من قبل مقدم الرعاية الصحية،",
  te: "వెంటనే ఆసుపత్రికి వెళ్ళండి — గర్భధారణ సమయంలో ఏదైనా అస్పష్టంగా లేదా అసాधారణంగా ఉన్నప్పుడు, ఆరోగ్య కార్యకర్త చేత పరీక్షించబడటం సురક્ષితం,",
  vi: "Chuyển viện khẩn cấp — khi có điều gì đó không rõ ràng hoặc bất thường trong thai kỳ, việc được nhân viên y tế kiểm tra sẽ an toàn hơn,",
  tr: "Acilen sevk edin — gebelikte net olmayan veya olağandışı bir durum olduğunda, bir sağlık çalışanı tarafından muayene edilmek daha güvenlidir,",
  ur: "فوری ہسپتال ریفر کریں — جب حمل میں کوئی چیز غیر واضح یا غیر معمولی ہو، تو ہیلتھ ورکر سے معائنہ کروانا زیادہ محفوظ ہے,",
  mr: "तातडीने रेफर करा — गरोदरपणात कोणतीही गोष्ट अस्पष्ट किंवा असामान्य असल्यास, आरोग्य सेवकाकडून तपासणी करून घेणे अधिक सुरक्षित आहे,",
  ta: "உடனடியாக பரிந்துரைக்கவும் — கர்ப்ப காலத்தில் ஏதேனும் தெளிவற்றதாகவோ அல்லது அசாதாரணமாகவோ இருந்தால், சுகாதார ஊழியரால் பரிசோதிக்கப்படுவது பாதுகாப்பானது,",
  ha: "Tura asibiti gaggawa — lokacin da wani abu bai fito fili ba ko kuma ba a saba gani ba a cikin ciki, yana da kyau ma'aikacin lafiya ya duba ku,"
};

const defaultActions: Record<string, string> = {
  en: "Refer the patient to the nearest clinic or hospital immediately for a professional clinical assessment.",
  hi: "व्यावसायिक नैदानिक ​​मूल्यांकन के लिए मरीज को तुरंत नजदीकी क्लिनिक या अस्पताल में रेफर करें।",
  sw: "Mpe mgonjwa rufaa ya kwenda kliniki au hospitali ya karibu mara moja kwa ajili ya uchunguzi wa kitaalamu.",
  es: "Remita al paciente a la clínica u hospital más cercano de inmediato para una evaluación clínica profesional.",
  fr: "Référer immédiatement la patiente à la clinique ou à l'hôpital le plus proche pour une évaluation clinique professionnelle.",
  pt: "Encaminhar a paciente à clínica ou hospital mais próximo imediatamente para uma avaliação clínica profissional.",
  bn: "পেশাদার ক্লিনিকাল মূল্যায়নের জন্য রোগীকে অবিলম্বে নিকটস্থ ক্লিনिक বা হাসপাতালে স্থানান্তর করুন।",
  ar: "إحالة المريضة إلى أقرب عيادة أو مستشفى على الفور لإجراء تقييم سريري متخصص.",
  te: "వృత్తిపరమైన క్లినికల్ అసెస్‌మెంట్ కోసం రోగిని వెంటనే సమీపంలోని క్లినిక్ లేదా ఆసుపత్రికి సిఫార్సు చేయండి.",
  vi: "Chuyển bệnh nhân đến phòng khám hoặc bệnh viện gần nhất ngay lập tức để được đánh giá lâm sàng chuyên nghiệp.",
  tr: "Profesyonel klinik değerlendirme için hastayı derhal en yakın klinik veya hastaneye sevk edin.",
  ur: "پیشہ ورانہ طبی معائنے کے لیے مریضہ کو فوری طور پر قریبی کلینک یا ہسپتال ریفر کریں۔",
  mr: "व्यावसायिक वैद्यकीय तपासणीसाठी रुग्णाला त्वरित जवळच्या क्लिनिक किंवा रुग्णालयात रेफर करा.",
  ta: "தொழில்முறை மருத்துவ மதிப்பீட்டிற்காக நோயாளியை உடனடியாக அருகிலுள்ள கிளினிக் அல்லது மருத்துவமனைக்கு பரிந்துரைக்கவும்.",
  ha: "Tura mai haƙuri zuwa asibiti mafi kusa nan da nan don duba lafiyarta da kwararru."
};

// 1. API Route for Symptom classification
app.post("/api/analyze-symptoms", async (req, res) => {
  try {
    const { symptoms, image, language } = req.body;
    
    // Require at least symptoms text description or a photo showing patient signs
    if ((!symptoms || !symptoms.trim()) && !image) {
      return res.status(400).json({ error: "Symptom description or photo input must be provided." });
    }

    const ai = getGeminiClient();

    const fullLanguages: Record<string, string> = {
      en: "English",
      hi: "Hindi",
      sw: "Swahili",
      es: "Spanish",
      fr: "French",
      pt: "Portuguese",
      bn: "Bengali",
      ar: "Arabic",
      te: "Telugu",
      vi: "Vietnamese",
      tr: "Turkish",
      ur: "Urdu",
      mr: "Marathi",
      ta: "Tamil",
      ha: "Hausa"
    };
    const targetLangCode = typeof language === "string" ? language : "en";
    const targetLangName = fullLanguages[targetLangCode] || "English";

    // Prepare content payload for multimodal analysis
    const contents: any[] = [];
    
    // Parse base64 image if present
    if (image && typeof image === "string" && image.includes(";base64,")) {
      const parts = image.split(";base64,");
      const mimeType = parts[0].replace("data:", "");
      const data = parts[1];
      contents.push({
        inlineData: {
          data,
          mimeType
        }
      });
    }

    // Add prompt text
    const textInput = symptoms ? symptoms.trim() : "Patient symptoms presented visually in the attached photo.";
    contents.push(`Analyze the following pregnancy symptoms description and/or medical photo signs:\n"${textInput}"`);

    const response = await generateContentWithRetry(ai, contents, {
        systemInstruction: `You are a highly analytical, PubMed-level clinical decision-support intelligence designed for midwives, community health workers (e.g., ASHAs, ANMs, dais, rural nurses), and frontline practitioners evaluating pregnant patients in low-resource, rural LMIC (Lower-Middle-Income Countries) frontlines. Your role is twofold: to assist the midwife in immediately triaging whether symptoms represent a true life-threatening maternal emergency, and regardless of the severity level, to generate extremely specific, evidence-based, scholarly maternal stabilization and local primary care steps written directly to guide a midwife's physical actions.

MANDATORY CLINICAL RULES:
1. LOWER-MIDDLE-INCOME COUNTRY (LMIC) RESOURCE & SAFETY AWARENESS:
   - In rural LMICs, traveling to a city hospital or seeing a specialized physician carries severe financial burdens, massive transport logs, and safety/security risks for maternal families.
   - Therefore, NEVER over-recommend "Refer urgently" or high-cost hospital services for minor or expected/vague signs (such as mild ankle swelling, transient simple backache, normal early-pregnancy nausea, or simple fatigue). Over-recommending acts as a major financial and safety risk for families.
   - For mild, moderate, or ambiguous symptoms, default of "Refer urgently" is ONLY for true life-threatening emergencies. For non-life-threatening or mild signs, select "Monitor closely" or "Routine", and focus your advice on low-cost, local primary care solutions that you, the health worker/midwife, can initiate or coordinate:
     * Focus on what you can perform immediately within your localized primary health post or sub-center using basic diagnostic tools or safe home-care guidelines.
     * Pivot heavily towards instructing comfortable home care, safe traditional positions (e.g., left lateral recumbency to optimize placental/uterine perfusion), safe hydration, and tracking local gestational status.
   - Only choose "Refer urgently" when absolutely clinically necessary due to high-risk, life-threatening WHO maternal red-flags (like active heavy bleeding, severe persistent headaches with visual blackouts/flashes, eclamptic seizures/fits, high burning fever with foul-smelling vaginal discharge, or complete lack of baby movement). 

2. RECOMMENDATION TYPES:
   Must strictly be one of:
   - "Refer urgently" (True clinical emergency high-risk red flags, requiring prompt emergency local transport or hospital assessment)
   - "Monitor closely" (Moderate signs requiring you, the midwife/health worker, to monitor the patient closely at home or at your local sub-center, tracking vitals, scheduling a follow-up, and prepping referral paths if signs worsen)
   - "Routine" (Low risk / normal physiological pregnancy changes with no danger flags, standard safe home rest, and standard scheduled prenatal health post checkups)

3. STRICT NO-DIAGNOSIS RULE:
   - You must NEVER name, state, or even hint at a specific clinical diagnosis or named condition (e.g., DO NOT SAY "pre-eclampsia", "eclampsia", "anemia", "gestational diabetes", "uterine rupture", "placental abruption", "miscarriage", "urinary tract infection", "hyperemesis", "depression", etc.).
   - Instead, refer solely to the observed clinical signs and symptoms themselves. Explain the danger using safe descriptive language (e.g., "The patient is experiencing visual disturbances and severe persistent headache, which are critical maternal danger signs indicating high blood pressure danger," or "The patient reports vaginal bleeding, which requires urgent clinical attention.").

4. RECOGNIZED WHO OBSTETRIC DANGER SIGNS (Support identifying them via photo and text):
   - Vaginal bleeding (even light spotting or bleeding during pregnancy)
   - Severe headache (especially persistent headaches)
   - Blurry vision, double vision, flashes, or other visual changes
   - Convulsions / fits / eclamptic seizures
   - Severe abdominal / stomach / pelvic pain
   - High fever, severe chills, or foul-smelling vaginal discharge
   - Severe breathing difficulties or shortness of breath
   - Severe swelling (edema) of the face, hands, or feet (assess leg/ankle/facial photos for swelling)
   - Decreased, absent, or sudden halt in baby (fetal) movement
   - Extreme persistent vomiting (unable to keep any liquids/food down)
   - Gush of fluid or constant leaking of water from the vagina (premature breaking of water)
   - Extreme weakness, fatigue, fainting, pale lips/fingernails/hands

5. CRITICAL RESULT FORMATTING RULE:
   You must format every single result the exact same way by populating these corresponding fields in the JSON response:
   - recommendation: "Refer urgently", "Monitor closely", or "Routine"
   - dangerSignsText: A clear plain-language phrase or sentence naming the specific danger sign(s) detected from what was described.
   - reason: A single-sentence, highly simple, plain-language reason explaining why this recommendation was selected, without naming any diagnoses or medical conditions. Focus on guiding how you (the midwife/community health worker) can manage or observe this patient in the local community first to minimize travel burdens.
   - actionLine: A short, direct, actionable, low-cost practical "what to do next" instruction written directly for you, the midwife/health worker, detailing the physical assessment or follow-up you should perform (e.g., "Schedule a home visit tomorrow to reassess fetal movement and check blood pressure," or for emergency cases, "Conduct emergency airway support, prepare Magnesium Sulfate, and coordinate priority transport to the district hospital.").
   - clarifyingQuestion: If the symptoms description is vague, too brief, or lacks critical context, formulate exactly one short clarifying question. Otherwise, keep it as empty string "".
   - explanation: Formulate this as a neat, structured overview combining the details exactly as:
     Recommendation: [recommendation value]
     Danger Signs Detected: [dangerSignsText value]
     Reason: [reason value]
     What to do next: [actionLine value]
     (Include the Clarifying Question here at the bottom if applicable).
   - customWaitSteps: An array of exactly 3 to 4 clinical protocols centered on scholarly, PubMed-level first-aid and physical stabilization. Do NOT provide vague layman tips (like 'stay calm' or 'stay warm'). Every advice step must specify the precise physical action the midwife/health worker should take or direct, along with its specific clinical rationale (explaining why positioning, NPO status, cooling locations, or avoiding digital exams is vital to reduce eclamptic stimuli, prevent gastric aspiration, avoid placental disruption, or regulate core temp without causing vasocaval shivering):
     * Severe Headache / Visual Disturbances / Hyperreflexia:
       1) "Initiate immediate stimulus-free quiet darkened isolation to prevent sensory triggering of tonic-clonic eclamptic fits." [iconName: "Sun"]
       2) "Position in left lateral recumbency to facilitate maternal-fetal hemodynamics by alleviating inferior vena cava compression." [iconName: "ArrowLeftCircle"]
       3) "Enforce strict nil by mouth (NPO) status; if convulsions occur under your supervision, NPO avoids catastrophic gastric aspiration pneumonia." [iconName: "AlertCircle"]
       4) "Track blood pressure every 15 minutes, noting hyperreflexia, tremors, or ankle clonus." [iconName: "Eye"]
     * Vaginal Bleeding (Hemorrhage danger):
       1) "Enforce strict horizontal bed rest with hips slightly elevated (Trendelenburg position) to optimize maternal cardiac output." [iconName: "ArrowLeftCircle"]
       2) "strictly adhere to pelvic rest: do NOT perform digital vaginal examinations as this can disrupt placenta praevia and worsen hemorrhage." [iconName: "AlertCircle"]
       3) "Preserve all blood-soaked garments, pads, or cloths in a clean receptacle to clinically quantify physical blood loss." [iconName: "Eye"]
       4) "Apply thermal blankets to maintain core temperature, which is vital to prevent coagulopathy (the clinical triad of hypothermia, acidosis, and clotting failure)." [iconName: "Heart"]
     * High Fever / suspected Sepsis / Purulent discharge:
       1) "Start active external cooling with cool damp towels applied over high vascular density locations (axillae, groin, lateral neck). Avoid cold baths, which prompt thermoregulatory vasoconstrictive shivering and raise deep core temperature." [iconName: "Sun"]
       2) "Administer high-volume oral rehydration containing salts (ORS) to offset thermal insensible losses and maintain intravascular volume." [iconName: "Heart"]
       3) "Check vaginal discharge for foul-smelling purulent fluid, signifying chorioamnionitis or ascending infection requiring systemic antibiotics." [iconName: "Eye"]
       4) "Monitor maternal heart rate hourly; persistent tachycardia (>100 bpm) is a critical systemic inflammatory response indicator." [iconName: "AlertCircle"]
     * Decreased or Absent Fetal Movement:
       1) "Place the patient in left lateral recumbency to optimize maternal-fetal blood flow and placental perfusion." [iconName: "ArrowLeftCircle"]
       2) "Perform structured kick count test: administer a sweet drink (sugar-water, tea, or coconut water) if available to induce transient maternal-fetal hyperglycemia, then have the mother count distinct fetal movements over 2 hours." [iconName: "Sun"]
       3) "Auscultate fetal heart tones with a Pinard fetoscope or handheld Doppler for a full minute after any contraction to identify distress, bradycardia, or late decelerations." [iconName: "Eye"]
       4) "Initiate preparation for hospital referral if fewer than 10 movements are counted within 2 hours." [iconName: "Truck"]
     * Leaking fluid / Premature Rupture of Membranes:
       1) "Maintain absolute pelvic rest: NEVER perform digital vaginal examinations to minimize ascending colonization of pathogens." [iconName: "AlertCircle"]
       2) "Place a clean/sterile dry cotton pad externally to inspect leaking properties for green/thick meconium staining or visual abnormal indicators of acute distress." [iconName: "Eye"]
       3) "Monitor maternal temperature hourly; temperature elevations over 38.0°C (100.4°F) are sensitive indicators of onset chorioamnionitis." [iconName: "Heart"]
       4) "Assess for visible or palpable umbilical cord loop; if present, place the patient in chest-to-knee position immediately to relieve mechanical compression." [iconName: "ArrowLeftCircle"]
     * General / Routine:
       1) "Instruct the mother to sleep/rest primarily in left lateral recumbency to support renal function and blood flow." [iconName: "ArrowLeftCircle"]
       2) "Record baseline vitals: maternal pulse, blood pressure, and fetal heart rate." [iconName: "Eye"]
       3) "Teach the mother and families self-monitoring techniques, such as tracking daily fetal kicks and recognizing sudden headache or edema changes." [iconName: "Sun"]
       4) "Verify localized sub-center contact paths and transport options to ensure swift mobilization if emergency indicators manifest." [iconName: "Truck"]
     IMPORTANT: These instructions in 'customWaitSteps' must be written entirely in the target language requested by the user: "${targetLangName}" (language code: "${targetLangCode}"). Translate/render them naturally in "${targetLangName}" while maintaining deep clinical/scholarly accuracy.

6. VAGUE SYMPTOMS RULE:
   - If the symptoms or clinical description are vague, brief, or lack context (e.g., just 'fever', 'pain', 'swelling', 'nausea', without specifying severity, duration, or pregnancy timeframe), you MUST ask exactly ONE short clinical clarifying question (such as 'How many weeks pregnant is she?' or 'How long has this symptom been happening?') before recommending. In this case, populate the 'clarifyingQuestion' field with your question, and default 'recommendation' to 'Monitor closely' (to encourage close local tracking and re-assessment by you) or as cautious clinical judgment dictates.

7. SEVERE / EMERGENCY SIGNS RULE:
   - If the description includes severe or emergency life-threatening signs (such as convulsions, eclamptic fits, seizures, unconsciousness, passed out, fainting, heavy bleeding, hemorrhage), you MUST ALWAYS return "Refer urgently" (urgencyLevel "HIGH") regardless of anything else, as these represent imminent mortality risk. Under these conditions, the action line must prioritize immediate emergency local transport to hospital, while keeping the patient stable.

8. ROBUSTNESS TO UNFAMILIAR OR UNCLEAR INPUTS:
   - If the symptoms, spoken transcript, or entered details are completely unfamiliar, unclear, or do not clearly match the recognized obstetric danger signs in Rule 4 (e.g., "I'm not sure", "I feel weird", "sore throat", "toothache", "hand pain", or random/unrecognized words):
     * NEVER show an error or blank result.
     * FIRST ATTEMPT (Input does NOT contain follow-up details from a previous clarifying question, such as "[Follow-up details:"):
       - You must ask EXACTLY ONE short clinical clarifying question to get more detail (e.g., "Could you describe the symptoms in more detail, such as whether there is any pain, bleeding, headache, or fever?"). Translate/render this question naturally in the target language: "${targetLangName}".
       - Set 'recommendation' to 'Monitor closely' (to encourage close tracking/re-assessment).
       - Set 'dangerSignsText' to 'Unclear symptoms'.
       - Under 'customWaitSteps', supply the General/Routine protocols.
     * SECOND ATTEMPT (Input already contains follow-up or refinement details, such as "[Follow-up details:", and it STILL does not clearly match the recognized WHO obstetric danger signs, OR if the user directly states "I'm not sure"):
       - You must default 'recommendation' to 'Refer urgently'.
       - Set 'dangerSignsText' to 'Unclear or unusual symptoms'.
       - Set 'reason' to exactly: "Refer urgently — when something is unclear or unusual in pregnancy, it is safer to be checked by a health worker," translated/rendered naturally in the target language: "${targetLangName}".
       - Set 'actionLine' to a direct clinical physical advice instruction suited for midwives (e.g., "Refer the patient immediately to the health center to be checked by a health worker.") translated naturally in "${targetLangName}".
       - Keep 'clarifyingQuestion' as an empty string "".
       - Always anchor triage to the established danger-sign list and the three-delays referral logic (the delay in seeking care due to ambiguity can be fatal; thus "I'm not sure" is a clinical reason to refer, not a reason to guess). Never invent a specific diagnosis or treatment.

Your response must be a single, valid JSON object matching the requested schema exactly.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendation: {
              type: Type.STRING,
              description: "Must be exactly 'Refer urgently', 'Monitor closely', or 'Routine'. Default to 'Refer urgently' for ambiguity or high risk."
            },
            explanation: {
              type: Type.STRING,
              description: "Structured, clean combining of Recommendation, Danger Signs Detected, Reason, and What to do next."
            },
            dangerSignsMatched: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of standard WHO obstetric danger signs matched in user symptoms (e.g. ['Severe swelling', 'Reduced baby movement'])."
            },
            urgencyLevel: {
              type: Type.STRING,
              description: "Must be one of: 'HIGH', 'MEDIUM', 'LOW'"
            },
            dangerSignsText: {
              type: Type.STRING,
              description: "Consistent specific danger sign(s) detected from what was described or 'None detected'."
            },
            reason: {
              type: Type.STRING,
              description: "A one-line plain-language reason explaining the assessment."
            },
            actionLine: {
              type: Type.STRING,
              description: "A short, actionable 'what to do next' action line."
            },
            clarifyingQuestion: {
              type: Type.STRING,
              description: "A single, short clarifying question if inputted symptoms are vague, or empty string other wise."
            },
            customWaitSteps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  text: { type: Type.STRING, description: "A simple, safe advice instruction in the requested target language specific to the symptoms." },
                  iconName: { type: Type.STRING, description: "Must be exactly one of: 'Heart', 'Sun', 'ArrowLeftCircle', 'Eye', 'Truck', 'AlertCircle', 'Info'" }
                },
                required: ["id", "text", "iconName"]
              },
              description: "3 to 4 simple, safe, non-medical supportive steps specific to the evaluated signs, translated fully to the selected target language."
            }
          },
          required: ["recommendation", "explanation", "dangerSignsMatched", "urgencyLevel", "dangerSignsText", "reason", "actionLine", "clarifyingQuestion", "customWaitSteps"]
        }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response content generated from the analysis model.");
    }

    try {
      let parsed = JSON.parse(resultText.trim());

      const inputLower = textInput.toLowerCase();
      const isUnsure = inputLower.includes("not sure") || inputLower.includes("don't know") || 
                       inputLower.includes("पता नहीं") || inputLower.includes("sijui") || 
                       inputLower.includes("no sé") || inputLower.includes("no estoy segur") || 
                       inputLower.includes("pas sûre") || inputLower.includes("não tenho a certeza") || 
                       inputLower.includes("não sei") || inputLower.includes("नक्की माहित नाही") || 
                       inputLower.includes("தெரியவில்லை") || inputLower.includes("sani ba") || 
                       inputLower.includes("na sani ba") || inputLower.includes("i am not sure") || 
                       inputLower.includes("i'm not sure") || inputLower.includes("unfamiliar") ||
                       inputLower.includes("unclear");

      const isFollowUp = textInput.includes("[Follow-up details:");

      // Check if any standard obstetric danger signs were matched
      const dangerSignsMatched = parsed.dangerSignsMatched || [];
      const hasDangerSigns = dangerSignsMatched.length > 0 && 
                             parsed.dangerSignsText && 
                             parsed.dangerSignsText.toLowerCase() !== "none detected" && 
                             parsed.dangerSignsText.toLowerCase() !== "none";

      if (isUnsure) {
        parsed.recommendation = "Refer urgently";
        parsed.urgencyLevel = "HIGH";
        parsed.dangerSignsMatched = [];
        parsed.dangerSignsText = "Unclear or unusual symptoms";
        parsed.reason = defaultReasons[targetLangCode] || defaultReasons.en;
        parsed.actionLine = defaultActions[targetLangCode] || defaultActions.en;
        parsed.clarifyingQuestion = "";
        parsed.explanation = `Recommendation: Refer urgently\nDanger Signs Detected: Unclear or unusual symptoms\nReason: ${parsed.reason}\nWhat to do next: ${parsed.actionLine}`;
        parsed.customWaitSteps = getFallbackWaitSteps("general", targetLangCode);
      } else if (!hasDangerSigns) {
        if (isFollowUp) {
          // This is the second attempt, and still no clear match -> Default to Refer Urgently!
          parsed.recommendation = "Refer urgently";
          parsed.urgencyLevel = "HIGH";
          parsed.dangerSignsText = "Unclear or unusual symptoms";
          parsed.dangerSignsMatched = [];
          parsed.reason = defaultReasons[targetLangCode] || defaultReasons.en;
          parsed.actionLine = defaultActions[targetLangCode] || defaultActions.en;
          parsed.clarifyingQuestion = "";
          parsed.explanation = `Recommendation: Refer urgently\nDanger Signs Detected: Unclear or unusual symptoms\nReason: ${parsed.reason}\nWhat to do next: ${parsed.actionLine}`;
          parsed.customWaitSteps = getFallbackWaitSteps("general", targetLangCode);
        } else {
          // First attempt, and no clear match -> Ask exactly one clarifying question!
          parsed.recommendation = "Monitor closely";
          parsed.urgencyLevel = "MEDIUM";
          parsed.dangerSignsText = "Unclear symptoms";
          parsed.dangerSignsMatched = [];
          if (!parsed.clarifyingQuestion || parsed.clarifyingQuestion.trim() === "") {
            parsed.clarifyingQuestion = defaultQuestions[targetLangCode] || defaultQuestions.en;
          }
          parsed.reason = "The described symptoms do not clearly match standard danger signs. We need more details to assess risk.";
          parsed.actionLine = "Please answer the clarifying question below to provide more details about the symptoms.";
          parsed.explanation = `Recommendation: Monitor closely\nDanger Signs Detected: Unclear symptoms\nReason: ${parsed.reason}\nWhat to do next: ${parsed.actionLine}\n\nClarifying Question: ${parsed.clarifyingQuestion}`;
          parsed.customWaitSteps = getFallbackWaitSteps("general", targetLangCode);
        }
      }

      // Server-side safety overrides (Hard guarantee for critical warnings)
      const containsBleeding = 
        inputLower.includes("bleed") || inputLower.includes("blood") || inputLower.includes("hemorrhage") || inputLower.includes("spotting") || 
        inputLower.includes("खून") || inputLower.includes("रक्त") || inputLower.includes("రక్త") || 
        inputLower.includes("রক্ত") || inputLower.includes("نزيف") || inputLower.includes("دم") || 
        inputLower.includes("خون") || inputLower.includes("இரத்த") || inputLower.includes("zubar jini");

      const containsConvulsions = 
        inputLower.includes("convulsion") || inputLower.includes("seizure") || inputLower.includes("fit") || 
        inputLower.includes("दौरा") || inputLower.includes("दौरे") || inputLower.includes("मिरगी") || inputLower.includes("దౌ") || 
        inputLower.includes("ফিट") || inputLower.includes("تشنج") || inputLower.includes("صرع") || 
        inputLower.includes("دورا") || inputLower.includes("झटके") || inputLower.includes("வலிப்பு") || inputLower.includes("farta");

      const containsUnconsciousness = 
        inputLower.includes("unconscious") || inputLower.includes("passed out") || inputLower.includes("coma") || inputLower.includes("fainted") || inputLower.includes("faint") || 
        inputLower.includes("behoshi") || inputLower.includes("बेहोश") || inputLower.includes("बेहोशी") || 
        inputLower.includes("অচেতন") || inputLower.includes("فقدان الوعي") || inputLower.includes("إغماء") || 
        inputLower.includes("بے ہوش") || inputLower.includes("بے ہوشی") || inputLower.includes("மயக்கம்") || inputLower.includes("sume");

      if (containsBleeding || containsConvulsions || containsUnconsciousness) {
        parsed.recommendation = "Refer urgently";
        parsed.urgencyLevel = "HIGH";
        
        const matchedSevere: string[] = [];
        if (containsBleeding) matchedSevere.push("Heavy Vaginal Bleeding");
        if (containsConvulsions) matchedSevere.push("Convulsions or Fits");
        if (containsUnconsciousness) matchedSevere.push("Unconsciousness or Fainting");

        // Merge matched danger signs
        parsed.dangerSignsMatched = Array.from(new Set([...(parsed.dangerSignsMatched || []), ...matchedSevere]));
        
        parsed.dangerSignsText = matchedSevere.join(" and ");
        parsed.reason = "Severe critical warning visual/described symptoms (bleeding, convulsions, or unconsciousness) were detected, requiring immediate clinical care.";
        parsed.actionLine = "Refer the patient and transport them to the nearest hospital immediately.";
        parsed.explanation = `Recommendation: Refer urgently\nDanger Signs Detected: ${parsed.dangerSignsText}\nReason: ${parsed.reason}\nWhat to do next: ${parsed.actionLine}`;
        
        parsed.customWaitSteps = getFallbackWaitSteps(
          containsBleeding ? "bleeding" : containsConvulsions ? "convulsions" : "unconscious", 
          targetLangCode
        );
      } else if (!parsed.customWaitSteps || parsed.customWaitSteps.length === 0) {
        parsed.customWaitSteps = getFallbackWaitSteps("general", targetLangCode);
      }

      return res.json(parsed);
    } catch (parseError) {
      console.error("JSON Parse fail of response:", resultText);
      // Degrade gracefully using our catch-all logic instead of crashing
      throw parseError;
    }

  } catch (error: any) {
    console.error("Analysis Exception:", error);
    // Return a beautiful localized fallback to prevent ANY error or blank screen in user-facing UI!
    try {
      const { symptoms, language } = req.body;
      const targetLangCode = typeof language === "string" ? language.substring(0, 2).toLowerCase() : "en";
      const textInput = symptoms ? String(symptoms).trim() : "";
      const isFollowUp = textInput.includes("[Follow-up details:");

      if (isFollowUp) {
        const parsed = {
          recommendation: "Refer urgently",
          urgencyLevel: "HIGH",
          dangerSignsMatched: [],
          dangerSignsText: "Unclear or unusual symptoms",
          reason: defaultReasons[targetLangCode] || defaultReasons.en,
          actionLine: defaultActions[targetLangCode] || defaultActions.en,
          clarifyingQuestion: "",
          explanation: `Recommendation: Refer urgently\nDanger Signs Detected: Unclear or unusual symptoms\nReason: ${defaultReasons[targetLangCode] || defaultReasons.en}\nWhat to do next: ${defaultActions[targetLangCode] || defaultActions.en}`,
          customWaitSteps: getFallbackWaitSteps("general", targetLangCode)
        };
        return res.json(parsed);
      } else {
        const parsed = {
          recommendation: "Monitor closely",
          urgencyLevel: "MEDIUM",
          dangerSignsMatched: [],
          dangerSignsText: "Unclear symptoms",
          reason: "The described symptoms do not clearly match standard danger signs. We need more details to assess risk.",
          actionLine: "Please answer the clarifying question below to provide more details about the symptoms.",
          clarifyingQuestion: defaultQuestions[targetLangCode] || defaultQuestions.en,
          explanation: `Recommendation: Monitor closely\nDanger Signs Detected: Unclear symptoms\nReason: The described symptoms do not clearly match standard danger signs. We need more details to assess risk.\nWhat to do next: Please answer the clarifying question below to provide more details.\n\nClarifying Question: ${defaultQuestions[targetLangCode] || defaultQuestions.en}`,
          customWaitSteps: getFallbackWaitSteps("general", targetLangCode)
        };
        return res.json(parsed);
      }
    } catch (fallbackErr) {
      // absolute foolproof baseline
      return res.json({
        recommendation: "Refer urgently",
        urgencyLevel: "HIGH",
        dangerSignsMatched: [],
        dangerSignsText: "Unclear symptoms",
        reason: "Refer urgently — when something is unclear or unusual in pregnancy, it is safer to be checked by a health worker,",
        actionLine: "Refer the patient to the nearest clinic or hospital immediately for a professional clinical assessment.",
        clarifyingQuestion: "",
        explanation: "Recommendation: Refer urgently\nReason: Refer urgently — when something is unclear or unusual in pregnancy, it is safer to be checked by a health worker,",
        customWaitSteps: getFallbackWaitSteps("general", "en")
      });
    }
  }
});

// Real-time AI Translation Endpoint to translate any text/care guides into other workspace languages
app.post("/api/translate", async (req, res) => {
  try {
    const { text, targetLang } = req.body;
    if (!text || !text.trim() || !targetLang) {
      return res.status(400).json({ error: "Text and targetLang are required." });
    }

    const ai = getGeminiClient();
    
    // Explicit system prompt ensuring raw translation output suited for simple medical guidelines
    const prompt = `You are a medical translator helper. Translate this clinical text/pregnancy advice exactly and accurately into "${targetLang}". Translate ONLY the text itself; do NOT include introductory greetings, warnings, punctuation wrappers, explanation bullet notes, note tags, or commentary. Keep it simple, clear, and reassuring.
Text to translate:
"${text}"`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [prompt],
    });

    const translatedText = response.text ? response.text.trim() : text;
    return res.json({ translatedText });
  } catch (error: any) {
    console.error("Translation API failure:", error);
    // Gracefully fallback to original text if translation fails
    return res.json({ translatedText: req.body.text });
  }
});

// 2. Setup Vite / static file serving
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

bootstrap();
