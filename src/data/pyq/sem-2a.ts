import type { PyqSet } from './types';

export const sem2a: PyqSet[] = [
  {
    chapter: 'sem-2/applied-biochemistry/acid-base-balance',
    questions: [
      {
        q: 'Define acid–base balance. Describe the normal arterial blood gas values and explain how the lungs and kidneys regulate pH in the body.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Acid–base balance is the maintenance of blood pH within a narrow range so that body cells and enzymes function normally.',
          points: [
            '**Normal pH:** The normal arterial blood pH is 7.35–7.45.',
            '**Normal PaCO₂:** The normal partial pressure of carbon dioxide is 35–45 mm Hg.',
            '**Normal bicarbonate:** The normal bicarbonate level is 22–26 mmol/L.',
            '**Lungs regulate pH:** The lungs remove carbon dioxide through ventilation; faster breathing removes more CO₂ and raises pH.',
            '**Kidneys regulate pH:** The kidneys reabsorb bicarbonate and excrete hydrogen ions in urine to correct acidity.',
            '**Buffer systems:** Blood buffers such as bicarbonate and haemoglobin neutralise acids and bases quickly.',
            '**Respiratory compensation:** The lungs adjust within minutes by changing the rate and depth of breathing.',
            '**Renal compensation:** The kidneys adjust over hours to days by changing acid and bicarbonate excretion.',
            '**Nurse\'s role:** Monitor arterial blood gas values, observe breathing, and report abnormal pH or gas values promptly.',
          ],
          conclusion: 'Maintaining normal pH through lung and kidney regulation protects organ function and prevents acidosis or alkalosis.',
          examTip: 'State normal ABG values first, then explain lung and kidney mechanisms point by point.',
        },
      },
      {
        q: 'Write short notes on the common causes of respiratory acidosis and metabolic alkalosis.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Respiratory acidosis and metabolic alkalosis are acid–base imbalances caused by abnormal carbon dioxide retention or bicarbonate gain.',
          points: [
            '**Respiratory acidosis causes:** Hypoventilation from airway obstruction, drug overdose, or lung disease such as COPD.',
            '**CO₂ retention:** Retained carbon dioxide forms carbonic acid, lowering blood pH.',
            '**Metabolic alkalosis causes:** Excessive loss of acid through vomiting or gain of bicarbonate from antacid therapy.',
            '**Diuretic effect:** Loop and thiazide diuretics cause loss of hydrogen and potassium ions, leading to alkalosis.',
            '**Nurse\'s role:** Monitor breathing, ABG results, and electrolyte levels; report imbalance early.',
          ],
          conclusion: 'Early detection of the cause guides treatment to restore normal pH.',
          examTip: 'List two causes for each imbalance and link them to the pH change.',
        },
      },
      {
        q: 'State the normal pH range of arterial blood and define acidosis and alkalosis.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Arterial blood pH must stay within a tight range for normal cellular activity.',
          points: [
            '**Normal pH range:** The normal arterial blood pH is 7.35–7.45.',
            '**Acidosis:** Acidosis is a condition in which blood pH falls below 7.35 due to excess acid or loss of base.',
            '**Alkalosis:** Alkalosis is a condition in which blood pH rises above 7.45 due to excess base or loss of acid.',
          ],
          conclusion: 'Recognising pH changes helps the nurse identify acid–base disorders early.',
          examTip: 'State the normal range first, then define acidosis and alkalosis by direction of pH change.',
        },
      },
      {
        q: 'Name one buffering system of the blood and state its role in maintaining pH.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Blood buffers are chemical systems that resist sudden changes in pH.',
          points: [
            '**Bicarbonate buffer system:** The bicarbonate–carbonic acid pair is the main blood buffer.',
            '**Role:** It neutralises strong acids by converting them to carbonic acid, which is removed as carbon dioxide by the lungs.',
          ],
          conclusion: 'Buffer systems prevent rapid pH shifts that could harm body cells.',
          examTip: 'Name one buffer and explain how it removes acid or base.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-biochemistry/carbohydrates',
    questions: [
      {
        q: 'Classify carbohydrates with suitable examples. Describe digestion and absorption of carbohydrates in the human body.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Carbohydrates are energy-giving nutrients made of carbon, hydrogen and oxygen, classified by their chemical structure.',
          points: [
            '**Monosaccharides:** Simple sugars such as glucose, fructose and galactose.',
            '**Disaccharides:** Two sugar units joined together, such as sucrose, lactose and maltose.',
            '**Polysaccharides:** Many sugar units joined together, such as starch, glycogen and cellulose.',
            '**Digestion in mouth:** Salivary amylase begins starch digestion into maltose.',
            '**Digestion in small intestine:** Pancreatic amylase and intestinal enzymes break disaccharides into monosaccharides.',
            '**Absorption:** Glucose, fructose and galactose are absorbed through the villi of the small intestine into blood.',
            '**Transport to liver:** Absorbed sugars travel via the portal vein to the liver for storage or use.',
            '**Cellular use:** Glucose enters cells with insulin and is oxidised to release energy.',
          ],
          conclusion: 'Digestion and absorption convert dietary carbohydrates into glucose, the body\'s main energy fuel.',
          examTip: 'Give the three classes with examples, then trace digestion from mouth to absorption in the small intestine.',
        },
      },
      {
        q: 'Write short notes on glycogen synthesis and glycogenolysis.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Glycogen synthesis and glycogenolysis are the processes by which the liver and muscle store and release glucose.',
          points: [
            '**Glycogenesis:** Excess glucose is converted into glycogen and stored in liver and muscle when blood glucose is high.',
            '**Insulin role:** Insulin promotes glycogen synthesis by activating glycogen synthase.',
            '**Glycogenolysis:** Stored glycogen is broken down into glucose when blood glucose falls between meals.',
            '**Glucagon role:** Glucagon stimulates glycogen breakdown in the liver to raise blood glucose.',
            '**Nurse\'s role:** Recognise signs of hypoglycaemia and monitor blood glucose in diabetic patients.',
          ],
          conclusion: 'These opposing processes keep blood glucose stable for energy needs.',
          examTip: 'State where glycogen is stored and name insulin and glucagon as the key hormones.',
        },
      },
      {
        q: 'Define blood glucose and state its normal fasting value.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Blood glucose is the amount of sugar circulating in the blood, used as energy by body cells.',
          points: [
            '**Definition:** Blood glucose is the concentration of glucose present in the bloodstream.',
            '**Normal fasting value:** The normal fasting blood glucose level is 70–100 mg/dL.',
          ],
          conclusion: 'Maintaining normal blood glucose prevents hyperglycaemia and hypoglycaemia.',
          examTip: 'State the definition and give the normal fasting range in mg/dL.',
        },
      },
      {
        q: 'List two functions of glucose in the body.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Glucose is the primary source of energy for body cells, especially the brain and red blood cells.',
          points: [
            '**Energy production:** Glucose is oxidised during cellular respiration to release ATP for body work.',
            '**Energy storage:** Excess glucose is stored as glycogen in liver and muscle or converted to fat.',
          ],
          conclusion: 'Glucose fuels vital organs and supports physical activity.',
          examTip: 'List two clear functions such as energy production and storage.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-biochemistry/clinical-enzymology',
    questions: [
      {
        q: 'Define enzymes. Classify enzymes based on the reaction they catalyse and state the clinical significance of measuring serum enzymes.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Enzymes are biological catalysts that speed up chemical reactions in the body without being used up.',
          points: [
            '**Definition:** Enzymes are protein catalysts that lower activation energy and speed up metabolic reactions.',
            '**Oxidoreductases:** Enzymes that catalyse oxidation-reduction reactions, such as cytochrome oxidase.',
            '**Transferases:** Enzymes that transfer a functional group from one molecule to another, such as transaminases.',
            '**Hydrolases:** Enzymes that break bonds using water, such as digestive enzymes like amylase.',
            '**Lyases:** Enzymes that break bonds without water or oxidation, such as decarboxylases.',
            '**Isomerases:** Enzymes that rearrange atoms within a molecule, such as phosphoglucomutase.',
            '**Ligases:** Enzymes that join two molecules using ATP, such as DNA ligase.',
            '**Clinical significance:** Raised serum enzymes indicate tissue damage and help diagnose diseases such as myocardial infarction and liver disease.',
          ],
          conclusion: 'Serum enzyme measurement is a valuable tool for detecting organ damage and guiding diagnosis.',
          examTip: 'Define enzymes, list all six classes with examples, then explain clinical significance.',
        },
      },
      {
        q: 'Write short notes on the clinical importance of serum alanine aminotransferase (ALT) and aspartate aminotransferase (AST).',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'ALT and AST are liver enzymes released into the blood when liver cells are injured.',
          points: [
            '**ALT:** Found mainly in the liver; raised levels indicate hepatocellular damage such as hepatitis.',
            '**AST:** Found in liver, heart, muscle and red blood cells; raised levels indicate tissue injury.',
            '**Liver disease:** Both enzymes rise in viral hepatitis, cirrhosis and drug-induced liver injury.',
            '**Myocardial infarction:** AST may rise with ALT in heart muscle damage.',
            '**Nurse\'s role:** Monitor enzyme levels, watch for signs of liver failure, and report abnormal values.',
          ],
          conclusion: 'ALT and AST are sensitive markers of liver and tissue damage.',
          examTip: 'State where each enzyme is found and the conditions that raise their levels.',
        },
      },
      {
        q: 'State one enzyme that is raised in myocardial infarction.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Myocardial infarction damages heart muscle, releasing cardiac enzymes into the bloodstream.',
          points: [
            '**Enzyme:** Creatine kinase-MB (CK-MB) or troponin I/T is raised in myocardial infarction.',
            '**Diagnosis:** Serial enzyme measurements help confirm heart muscle injury.',
          ],
          conclusion: 'Cardiac enzymes support early diagnosis and treatment of heart attack.',
          examTip: 'Name CK-MB or troponin as the enzyme raised in myocardial infarction.',
        },
      },
      {
        q: 'Define isoenzyme and give one example.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Isoenzymes are different forms of the same enzyme that catalyse the same reaction but differ in structure.',
          points: [
            '**Definition:** Isoenzymes are multiple molecular forms of an enzyme with similar activity but different properties.',
            '**Example:** Lactate dehydrogenase (LDH) has five isoenzymes (LDH-1 to LDH-5) found in different tissues.',
          ],
          conclusion: 'Isoenzyme patterns help identify which tissue is damaged.',
          examTip: 'Define isoenzymes and give LDH or CK-MB as an example.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-biochemistry/heme-catabolism',
    questions: [
      {
        q: 'Describe the breakdown of haemoglobin into bilirubin. Differentiate between unconjugated and conjugated bilirubin and outline the pathway of bilirubin excretion.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Haemoglobin from old red blood cells is broken down into bilirubin, which is then excreted through bile.',
          points: [
            '**Red blood cell breakdown:** Old red cells are destroyed in the spleen and bone marrow after about 120 days.',
            '**Haem and globin:** Haemoglobin splits into globin (reused) and haem, which is converted to biliverdin then bilirubin.',
            '**Unconjugated bilirubin:** Bilirubin bound to albumin in blood, insoluble in water, also called indirect bilirubin.',
            '**Conjugated bilirubin:** Bilirubin combined with glucuronic acid in the liver, water-soluble, also called direct bilirubin.',
            '**Liver uptake:** The liver takes up unconjugated bilirubin, conjugates it, and secretes it into bile.',
            '**Intestine:** Bacteria convert bilirubin to urobilinogen; some is excreted in faeces and some reabsorbed.',
            '**Kidneys:** A small amount of urobilinogen is excreted in urine.',
            '**Nurse\'s role:** Watch for jaundice, monitor bilirubin levels, and assess skin and sclera for yellow discolouration.',
          ],
          conclusion: 'Bilirubin is produced from haem breakdown and excreted via the liver, intestine and kidneys.',
          examTip: 'Describe haemoglobin breakdown, contrast unconjugated and conjugated bilirubin, then trace excretion through liver and gut.',
        },
      },
      {
        q: 'Write short notes on the causes of jaundice.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Jaundice is the yellow discolouration of skin and sclera caused by raised bilirubin in the blood.',
          points: [
            '**Pre-hepatic jaundice:** Excess red cell breakdown, as in haemolytic anaemia or malaria, raises unconjugated bilirubin.',
            '**Hepatic jaundice:** Liver cell damage from hepatitis or cirrhosis impairs bilirubin conjugation.',
            '**Post-hepatic jaundice:** Bile duct obstruction from gallstones or tumour blocks bilirubin excretion.',
            '**Nurse\'s role:** Assess for yellow skin and sclera, dark urine, and pale stools; report findings early.',
          ],
          conclusion: 'Identifying whether jaundice is pre-hepatic, hepatic or post-hepatic guides treatment.',
          examTip: 'Name the three types of jaundice and one cause for each.',
        },
      },
      {
        q: 'Define jaundice and state its normal serum bilirubin level.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Jaundice is a clinical sign of excess bilirubin in the blood and tissues.',
          points: [
            '**Definition:** Jaundice is the yellow colour of skin, sclera and mucous membranes due to hyperbilirubinaemia.',
            '**Normal value:** The normal serum bilirubin level is about 0.3–1.2 mg/dL.',
          ],
          conclusion: 'Raised bilirubin above the normal range produces visible jaundice.',
          examTip: 'Define jaundice and state the normal serum bilirubin range.',
        },
      },
      {
        q: 'Name the pigment responsible for the yellow colour in jaundice.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'The yellow colour in jaundice comes from a bile pigment formed during red cell breakdown.',
          points: [
            '**Pigment:** Bilirubin is the pigment responsible for the yellow colour in jaundice.',
            '**Deposition:** It deposits in skin, sclera and mucous membranes when blood levels rise.',
          ],
          conclusion: 'Bilirubin is the key pigment whose accumulation causes jaundice.',
          examTip: 'Name bilirubin as the pigment causing the yellow discolouration.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-biochemistry/immunochemistry',
    questions: [
      {
        q: 'Define antigen and antibody. Describe the structure of an immunoglobulin (IgG) molecule and list the classes of immunoglobulins with one function of each.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Antigens are foreign substances that trigger an immune response, while antibodies are proteins produced to neutralise them.',
          points: [
            '**Antigen:** An antigen is a substance such as a bacteria, virus or toxin that the body recognises as foreign.',
            '**Antibody:** An antibody is an immunoglobulin produced by plasma cells to bind and neutralise a specific antigen.',
            '**IgG structure:** IgG is a Y-shaped molecule with two heavy chains, two light chains, two antigen-binding sites and an Fc region.',
            '**IgG:** The most abundant antibody; provides long-term immunity and crosses the placenta to protect the fetus.',
            '**IgM:** The first antibody produced during infection; causes agglutination of pathogens.',
            '**IgA:** Found in secretions such as saliva, tears and breast milk; protects mucosal surfaces.',
            '**IgE:** Involved in allergic reactions and defence against parasites.',
            '**IgD:** Found on B-cell surfaces; acts as an antigen receptor in B-cell activation.',
          ],
          conclusion: 'Understanding immunoglobulins helps the nurse interpret immune status and infection risk.',
          examTip: 'Define antigen and antibody, describe IgG structure, then list all five immunoglobulin classes with one function each.',
        },
      },
      {
        q: 'Write short notes on the principle of the ELISA test.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'ELISA (enzyme-linked immunosorbent assay) detects and measures antigens or antibodies using an enzyme-linked reaction.',
          points: [
            '**Antigen-antibody binding:** The test uses the specific binding between an antigen and its antibody.',
            '**Enzyme label:** An enzyme is linked to an antibody or antigen to produce a measurable signal.',
            '**Substrate reaction:** A substrate is added; the enzyme converts it into a coloured product.',
            '**Measurement:** The intensity of colour is proportional to the amount of antigen or antibody present.',
            '**Nurse\'s role:** Collect and label samples correctly, explain the test to the patient, and report results.',
          ],
          conclusion: 'ELISA is a sensitive and specific method widely used for screening infections and hormones.',
          examTip: 'Explain antigen-antibody binding, enzyme label, substrate reaction and colour measurement.',
        },
      },
      {
        q: 'State the most abundant immunoglobulin in serum.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Immunoglobulins differ in abundance and function within the blood serum.',
          points: [
            '**Most abundant:** Immunoglobulin G (IgG) is the most abundant immunoglobulin in serum.',
            '**Function:** It provides long-term protection against bacteria and viruses.',
          ],
          conclusion: 'IgG is the main antibody circulating in blood and body tissues.',
          examTip: 'Name IgG as the most abundant immunoglobulin in serum.',
        },
      },
      {
        q: 'Name one clinical use of immunoglobulin estimation.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Immunoglobulin estimation measures antibody levels to assess immune function.',
          points: [
            '**Diagnosing immunodeficiency:** Low immunoglobulin levels help identify primary or secondary immune deficiency.',
            '**Monitoring disease:** Levels are tracked in conditions such as multiple myeloma and chronic infections.',
          ],
          conclusion: 'Immunoglobulin testing guides diagnosis and management of immune disorders.',
          examTip: 'State one clinical use such as diagnosing immunodeficiency or monitoring disease.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-biochemistry/lipids',
    questions: [
      {
        q: 'Classify lipids with examples. Describe digestion and absorption of fats and state the functions of cholesterol in the body.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Lipids are energy-rich organic compounds insoluble in water, classified by their chemical structure.',
          points: [
            '**Simple lipids:** Fats and oils, such as triglycerides found in butter and vegetable oil.',
            '**Compound lipids:** Lipids combined with other groups, such as phospholipids and lipoproteins.',
            '**Derived lipids:** Products of lipid breakdown, such as fatty acids, glycerol and cholesterol.',
            '**Digestion in mouth and stomach:** Lingual and gastric lipase begin breaking down short-chain fats.',
            '**Digestion in small intestine:** Bile emulsifies fats; pancreatic lipase splits triglycerides into fatty acids and monoglycerides.',
            '**Absorption:** Fatty acids and monoglycerides form micelles and are absorbed by the intestinal villi.',
            '**Transport:** Absorbed fats are packaged into chylomicrons and enter the lymph then blood.',
            '**Functions of cholesterol:** It forms cell membranes, is a precursor for steroid hormones and bile salts, and helps make vitamin D.',
          ],
          conclusion: 'Fats are digested, absorbed and transported for energy, while cholesterol supports cell and hormone function.',
          examTip: 'List lipid classes with examples, trace fat digestion and absorption, then state cholesterol functions.',
        },
      },
      {
        q: 'Write short notes on the formation and significance of ketone bodies.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Ketone bodies are acidic compounds produced when the liver breaks down fat for energy.',
          points: [
            '**Formation:** Ketone bodies form when carbohydrate intake is low and fat is mobilised for energy.',
            '**Types:** Acetoacetate, beta-hydroxybutyrate and acetone are the three ketone bodies.',
            '**Significance:** They provide an alternative fuel for the brain and tissues during starvation.',
            '**Ketosis:** Excess ketone production lowers blood pH and can lead to diabetic ketoacidosis.',
            '**Nurse\'s role:** Test urine for ketones, monitor blood glucose, and report fruity breath or deep breathing.',
          ],
          conclusion: 'Ketone bodies supply energy during low glucose but can cause dangerous acidosis if excessive.',
          examTip: 'Explain formation, name the types, state significance and mention diabetic ketoacidosis.',
        },
      },
      {
        q: 'State the normal range of fasting serum cholesterol.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Serum cholesterol is measured to assess cardiovascular risk.',
          points: [
            '**Normal range:** The normal fasting serum cholesterol level is below 200 mg/dL.',
            '**Desirable level:** Values under 200 mg/dL are considered desirable for adults.',
          ],
          conclusion: 'Keeping cholesterol within the normal range reduces the risk of heart disease.',
          examTip: 'State the normal fasting serum cholesterol level below 200 mg/dL.',
        },
      },
      {
        q: 'Name one essential fatty acid and its source.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Essential fatty acids cannot be made by the body and must be obtained from food.',
          points: [
            '**Example:** Linoleic acid (omega-6) and alpha-linolenic acid (omega-3) are essential fatty acids.',
            '**Source:** Linoleic acid is found in vegetable oils such as sunflower and safflower oil.',
          ],
          conclusion: 'Essential fatty acids support cell membranes, brain function and inflammation control.',
          examTip: 'Name one essential fatty acid and state a food source.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-biochemistry/organ-function-tests',
    questions: [
      {
        q: 'Describe the liver function tests and renal function tests used in clinical practice. State the normal values of any two tests in each.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Liver and renal function tests assess how well the liver and kidneys are working using blood and urine measurements.',
          points: [
            '**Liver function tests:** Measure enzymes, proteins and bilirubin to assess liver health.',
            '**Serum ALT:** Normal range is about 7–56 units/L; raised in liver cell damage.',
            '**Serum AST:** Normal range is about 10–40 units/L; raised in liver or heart injury.',
            '**Serum bilirubin:** Normal range is about 0.3–1.2 mg/dL; raised in jaundice.',
            '**Serum albumin:** Normal range is about 3.5–5.0 g/dL; low in liver disease.',
            '**Renal function tests:** Assess kidney filtration and waste removal.',
            '**Serum creatinine:** Normal range is about 0.6–1.2 mg/dL; raised in kidney impairment.',
            '**Blood urea nitrogen (BUN):** Normal range is about 7–20 mg/dL; raised in renal failure.',
            '**Nurse\'s role:** Collect samples correctly, monitor results, and report abnormal values to the doctor.',
          ],
          conclusion: 'Liver and renal function tests help detect organ dysfunction early and guide treatment.',
          examTip: 'List liver and renal tests, give normal values for two in each, and explain what raised values mean.',
        },
      },
      {
        q: 'Write short notes on the clinical significance of serum creatinine and blood urea nitrogen (BUN).',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Serum creatinine and BUN are blood tests used to evaluate kidney function.',
          points: [
            '**Serum creatinine:** A waste product from muscle breakdown; raised levels indicate reduced kidney filtration.',
            '**BUN:** Measures urea nitrogen from protein metabolism; high levels suggest kidney impairment or dehydration.',
            '**Kidney function:** Both tests reflect the glomerular filtration rate and ability to excrete waste.',
            '**Clinical use:** They help diagnose acute and chronic kidney disease and monitor dialysis.',
            '**Nurse\'s role:** Monitor fluid balance, report high creatinine or BUN, and watch for signs of uraemia.',
          ],
          conclusion: 'Creatinine and BUN are key markers of kidney function and renal failure.',
          examTip: 'State what each test measures, what raised values mean, and their clinical use.',
        },
      },
      {
        q: 'Name one liver function test and one kidney function test.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Liver and kidney function tests use blood samples to assess organ health.',
          points: [
            '**Liver function test:** Serum alanine aminotransferase (ALT) or serum bilirubin.',
            '**Kidney function test:** Serum creatinine or blood urea nitrogen (BUN).',
          ],
          conclusion: 'These tests screen for liver disease and kidney impairment.',
          examTip: 'Name one liver test (ALT or bilirubin) and one kidney test (creatinine or BUN).',
        },
      },
      {
        q: 'State the normal range of serum alanine aminotransferase (ALT) in adults.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Serum ALT is an enzyme used to assess liver cell injury.',
          points: [
            '**Normal range:** The normal serum ALT level in adults is about 7–56 units/L.',
            '**Interpretation:** Values above this range suggest liver cell damage such as hepatitis.',
          ],
          conclusion: 'ALT is a sensitive indicator of hepatocellular injury.',
          examTip: 'State the normal ALT range as about 7–56 units/L.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-biochemistry/proteins',
    questions: [
      {
        q: 'Classify proteins based on structure and function with examples. Describe the digestion and absorption of proteins.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Proteins are nitrogen-containing nutrients made of amino acids, classified by structure and function.',
          points: [
            '**Simple proteins:** Made only of amino acids, such as albumin and globulin.',
            '**Conjugated proteins:** Protein combined with a non-protein group, such as haemoglobin and mucin.',
            '**Derived proteins:** Products of protein breakdown, such as peptones and peptides.',
            '**Structural proteins:** Provide support, such as collagen and keratin.',
            '**Enzymes:** Catalyse reactions, such as amylase and pepsin.',
            '**Transport proteins:** Carry substances, such as haemoglobin carrying oxygen.',
            '**Digestion in stomach:** Pepsin in gastric juice begins breaking proteins into peptides.',
            '**Digestion in small intestine:** Pancreatic enzymes trypsin and chymotrypsin break proteins into smaller peptides.',
            '**Absorption:** Amino acids are absorbed through the villi of the small intestine into blood.',
          ],
          conclusion: 'Dietary proteins are digested into amino acids and absorbed for growth, repair and enzyme formation.',
          examTip: 'Classify proteins by structure and function with examples, then trace digestion from stomach to absorption.',
        },
      },
      {
        q: 'Write short notes on the essential and non-essential amino acids.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Amino acids are the building blocks of proteins, classified as essential or non-essential.',
          points: [
            '**Essential amino acids:** Cannot be made by the body and must come from food, such as lysine and methionine.',
            '**Non-essential amino acids:** Can be made by the body, such as alanine and glycine.',
            '**Number:** There are nine essential amino acids for adults.',
            '**Importance:** All essential amino acids must be present for protein synthesis to occur.',
            '**Nurse\'s role:** Ensure patients receive adequate protein intake through diet or supplements.',
          ],
          conclusion: 'Adequate intake of essential amino acids is needed for growth and tissue repair.',
          examTip: 'Define essential and non-essential amino acids, give examples, and state their importance.',
        },
      },
      {
        q: 'State one function of albumin in blood.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Albumin is the most abundant plasma protein and maintains blood volume.',
          points: [
            '**Maintains osmotic pressure:** Albumin holds water inside blood vessels and prevents fluid leaking into tissues.',
            '**Transport:** It carries hormones, drugs and bilirubin through the bloodstream.',
          ],
          conclusion: 'Low albumin can cause oedema due to fluid moving into tissues.',
          examTip: 'State one function such as maintaining colloidal osmotic pressure.',
        },
      },
      {
        q: 'Define protein-energy malnutrition in one sentence.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Protein-energy malnutrition is a deficiency of protein and energy intake.',
          points: [
            '**Definition:** Protein-energy malnutrition is a condition caused by inadequate intake of protein and calories.',
            '**Result:** It leads to weight loss, muscle wasting and weakened immunity.',
          ],
          conclusion: 'Early nutritional intervention prevents complications of malnutrition.',
          examTip: 'Define PEM as inadequate protein and calorie intake in one sentence.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/balanced-diet',
    questions: [
      {
        q: 'Define a balanced diet. Describe the food groups and the factors to be considered while planning a balanced diet for an adult.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'A balanced diet provides all nutrients in correct proportions to maintain health and energy.',
          points: [
            '**Definition:** A balanced diet contains carbohydrates, proteins, fats, vitamins, minerals, water and fibre in proper amounts.',
            '**Cereals and millets:** Provide energy through carbohydrates, such as rice, wheat and ragi.',
            '**Pulses and legumes:** Provide protein, such as dal, beans and chickpeas.',
            '**Milk and meat:** Provide protein and calcium, such as milk, curd, eggs and fish.',
            '**Fruits and vegetables:** Provide vitamins, minerals and fibre.',
            '**Fats and oils:** Provide concentrated energy, such as ghee, oil and nuts.',
            '**Age:** Nutrient needs vary with age, such as higher needs in growth and pregnancy.',
            '**Sex:** Men and women have different calorie and iron requirements.',
            '**Physical activity:** Active adults need more calories than sedentary adults.',
            '**Health status:** Illness, pregnancy and lactation change nutrient needs.',
          ],
          conclusion: 'A balanced diet planned around age, sex, activity and health prevents malnutrition and disease.',
          examTip: 'Define balanced diet, list food groups, then state planning factors such as age, sex and activity.',
        },
      },
      {
        q: 'Write short notes on the steps of meal planning.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Meal planning is the process of selecting and combining foods to meet nutritional needs.',
          points: [
            '**Assess needs:** Determine the person\'s age, sex, activity level and health condition.',
            '**Choose food groups:** Include cereals, pulses, vegetables, fruits, milk and fats in each meal.',
            '**Plan portion sizes:** Decide amounts based on calorie and nutrient requirements.',
           '**Consider budget and availability:** Select affordable, seasonal and locally available foods.',
            '**Prepare and serve:** Cook using healthy methods and serve at regular meal times.',
          ],
          conclusion: 'Good meal planning ensures balanced nutrition within budget and preference.',
          examTip: 'List assessment, food group selection, portion size, budget and preparation steps.',
        },
      },
      {
        q: 'State one principle of planning a balanced diet.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Planning a balanced diet follows principles that ensure nutrient adequacy.',
          points: [
            '**Include all food groups:** Every meal should contain cereals, pulses, vegetables, fruits, milk and fats.',
            '**Meet nutrient needs:** Provide enough energy, protein, vitamins and minerals for the person\'s age and activity.',
          ],
          conclusion: 'Following diet-planning principles prevents deficiencies and supports health.',
          examTip: 'State one principle such as including all food groups or meeting nutrient needs.',
        },
      },
      {
        q: 'Name one food group included in a balanced diet.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'A balanced diet draws foods from several groups that supply different nutrients.',
          points: [
            '**Example:** Cereals and millets such as rice, wheat and ragi are one food group.',
            '**Role:** They supply carbohydrates, the main source of energy.',
          ],
          conclusion: 'Each food group contributes specific nutrients needed for health.',
          examTip: 'Name one food group such as cereals, pulses, fruits, vegetables, milk or fats.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/carbohydrates',
    questions: [
      {
        q: 'Classify carbohydrates with food sources. State the functions of carbohydrates and the recommended daily allowance for an adult.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Carbohydrates are the body\'s main energy source and are classified by chemical structure.',
          points: [
            '**Monosaccharides:** Single sugars such as glucose from fruits and fructose from honey.',
            '**Disaccharides:** Double sugars such as sucrose from table sugar and lactose from milk.',
            '**Polysaccharides:** Complex carbohydrates such as starch from rice, wheat and potatoes.',
            '**Functions:** Carbohydrates provide energy for body activities and spare protein for tissue building.',
            '**Functions:** Fibre adds bulk to food and prevents constipation.',
            '**RDA:** An adult needs about 130 grams of carbohydrate per day as a minimum.',
            '**RDA:** About 45–65% of total daily calories should come from carbohydrates.',
            '**Nurse\'s role:** Advise patients on carbohydrate choices, especially in diabetes and obesity.',
          ],
          conclusion: 'Carbohydrates supply energy and fibre, and should form a major part of the adult diet.',
          examTip: 'Classify carbohydrates with food sources, state functions, and give the adult RDA.',
        },
      },
      {
        q: 'Write short notes on dietary fibre and its health benefits.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Dietary fibre is the indigestible part of plant foods that aids digestion.',
          points: [
            '**Types:** Soluble fibre dissolves in water (oats, beans); insoluble fibre adds bulk (whole grains, vegetables).',
            '**Prevents constipation:** Fibre adds bulk to stool and promotes regular bowel movements.',
            '**Controls blood sugar:** Soluble fibre slows glucose absorption after meals.',
            '**Lowers cholesterol:** Fibre binds bile acids and helps reduce blood cholesterol.',
            '**Nurse\'s role:** Encourage high-fibre foods and adequate fluid intake for patients.',
          ],
          conclusion: 'Dietary fibre supports digestion, blood sugar control and heart health.',
          examTip: 'State types, and list benefits such as preventing constipation and lowering cholesterol.',
        },
      },
      {
        q: 'Name one rich source of simple carbohydrates.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Simple carbohydrates are sugars that are quickly digested and absorbed.',
          points: [
            '**Example:** Table sugar (sucrose) is a rich source of simple carbohydrates.',
            '**Other sources:** Honey, jaggery and fruits also provide simple sugars.',
          ],
          conclusion: 'Simple carbohydrates give quick energy but should be limited in diabetes.',
          examTip: 'Name one rich source such as table sugar, honey or fruit.',
        },
      },
      {
        q: 'State the main function of glucose in the body.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Glucose is the preferred fuel for body cells, especially the brain.',
          points: [
            '**Main function:** Glucose provides energy for cellular activities through oxidation.',
            '**Brain fuel:** It is the primary energy source for the brain and red blood cells.',
          ],
          conclusion: 'Glucose is the body\'s main source of immediate energy.',
          examTip: 'State that glucose provides energy for cells, especially the brain.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/cookery-preservation',
    questions: [
      {
        q: 'Describe the principles of cookery. List the methods of cooking and state how each method affects the nutrient content of food.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Cookery principles aim to make food safe, digestible and tasty while preserving nutrients.',
          points: [
            '**Cleanliness:** Wash hands and keep utensils clean to prevent contamination.',
            '**Correct temperature:** Cook food at the right temperature to destroy germs.',
            '**Minimum water:** Use little water to prevent loss of water-soluble vitamins.',
            '**Boiling:** Cooking in water can lose vitamin C and B vitamins into the cooking water.',
            '**Steaming:** Preserves most nutrients since food does not touch water.',
            '**Frying:** Adds fat and calories and can destroy heat-sensitive vitamins.',
            '**Baking:** Causes some loss of B vitamins due to dry heat.',
            '**Microwaving:** Preserves nutrients well due to short cooking time.',
            '**Nurse\'s role:** Teach patients healthy cooking methods that retain nutrients.',
          ],
          conclusion: 'Choosing suitable cooking methods preserves nutrients and makes food safe and digestible.',
          examTip: 'State cookery principles, list cooking methods, and give the nutrient effect of each.',
        },
      },
      {
        q: 'Write short notes on common methods of food preservation used at home.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Food preservation prevents spoilage and keeps food safe for later use.',
          points: [
            '**Drying:** Removes water from food so microbes cannot grow, used for grains and herbs.',
            '**Refrigeration:** Slows microbial growth by keeping food at low temperature.',
            '**Freezing:** Stops microbial growth and keeps food for long periods.',
            '**Sugar and salt:** High concentrations preserve jams, pickles and cured foods.',
            '**Nurse\'s role:** Teach safe storage and handling to prevent food-borne illness.',
          ],
          conclusion: 'Home preservation methods extend shelf life and reduce food waste.',
          examTip: 'List drying, refrigeration, freezing and sugar/salt preservation with one example each.',
        },
      },
      {
        q: 'Name one advantage of steaming as a cooking method.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Steaming cooks food using steam from boiling water without direct contact.',
          points: [
            '**Advantage:** Steaming preserves water-soluble vitamins such as vitamin C and B vitamins.',
            '**Advantage:** It requires no added fat, keeping the food low in calories.',
          ],
          conclusion: 'Steaming is a nutrient-preserving, healthy cooking method.',
          examTip: 'State one advantage such as vitamin preservation or no added fat.',
        },
      },
      {
        q: 'State one method of preserving vegetables at home.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Vegetables can be preserved at home by methods that stop spoilage.',
          points: [
            '**Method:** Drying or sun-drying vegetables removes moisture and prevents microbial growth.',
            '**Method:** Freezing or pickling in salt or vinegar also preserves vegetables.',
          ],
          conclusion: 'Home preservation lets vegetables be stored safely for later use.',
          examTip: 'State one method such as drying, freezing or pickling.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/deficiency-disorders',
    questions: [
      {
        q: 'Describe protein-energy malnutrition. Differentiate between marasmus and kwashiorkor with their clinical features and dietary management.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Protein-energy malnutrition is a deficiency of protein and energy that commonly affects young children.',
          points: [
            '**Definition:** PEM is a group of disorders caused by inadequate intake of protein and calories.',
            '**Marasmus:** Caused by severe deficiency of both protein and energy, usually in infants under one year.',
            '**Marasmus features:** Severe weight loss, muscle wasting, thin arms and legs, wrinkled skin, and constant hunger.',
            '**Kwashiorkor:** Caused mainly by protein deficiency with adequate energy, usually after weaning.',
            '**Kwashiorkor features:** Oedema, pot belly, skin and hair changes, apathy, and enlarged liver.',
            '**Dietary management for marasmus:** Start with small, frequent feeds; gradually increase energy and protein.',
            '**Dietary management for kwashiorkor:** Give high-protein, high-energy diet; treat infections and correct electrolyte imbalance.',
            '**Nurse\'s role:** Monitor weight, provide nutritional rehabilitation, and educate mothers on feeding.',
          ],
          conclusion: 'Early recognition and dietary management of marasmus and kwashiorkor save lives and prevent stunting.',
          examTip: 'Define PEM, contrast marasmus and kwashiorkor features, and give dietary management for each.',
        },
      },
      {
        q: 'Write short notes on the clinical features of vitamin A deficiency.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Vitamin A deficiency affects vision, immunity and epithelial tissues.',
          points: [
            '**Night blindness:** Inability to see in dim light is the earliest sign.',
            '**Xerophthalmia:** Dryness and thickening of the conjunctiva and cornea.',
            '**Bitot\'s spots:** Foamy patches appear on the conjunctiva.',
            '**Corneal ulceration:** Severe deficiency can cause corneal damage and blindness.',
            '**Low immunity:** The child gets frequent infections such as diarrhoea and measles.',
          ],
          conclusion: 'Vitamin A deficiency leads to progressive eye damage and higher infection risk.',
          examTip: 'List night blindness, xerophthalmia, Bitot\'s spots, corneal ulceration and low immunity.',
        },
      },
      {
        q: 'Name one nutrient deficiency that causes night blindness.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Night blindness is difficulty seeing in dim light due to poor rhodopsin formation.',
          points: [
            '**Deficiency:** Vitamin A deficiency causes night blindness.',
            '**Role of vitamin A:** It is needed to form rhodopsin, the visual pigment for dim light.',
          ],
          conclusion: 'Vitamin A supplementation prevents and treats night blindness.',
          examTip: 'Name vitamin A deficiency as the cause of night blindness.',
        },
      },
      {
        q: 'State one clinical sign of iron-deficiency anaemia.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Iron-deficiency anaemia occurs when iron lack reduces haemoglobin formation.',
          points: [
            '**Sign:** Pallor of the skin, nails and conjunctiva is a common sign.',
            '**Other signs:** Fatigue, weakness and breathlessness on exertion.',
          ],
          conclusion: 'Pallor and fatigue indicate reduced oxygen-carrying capacity of blood.',
          examTip: 'State one sign such as pallor, fatigue or breathlessness.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/fats',
    questions: [
      {
        q: 'Classify fats with examples. Describe the functions of fats and state the effects of excess fat intake on health.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Fats are concentrated energy-yielding nutrients classified by their chemical structure.',
          points: [
            '**Saturated fats:** No double bonds, solid at room temperature, such as butter and ghee.',
            '**Unsaturated fats:** Have double bonds, liquid at room temperature, such as vegetable oils.',
            '**Trans fats:** Formed during hydrogenation, found in some fried and baked foods.',
            '**Functions:** Fats provide concentrated energy, about 9 kcal per gram.',
            '**Functions:** Fats form cell membranes and insulation around organs.',
            '**Functions:** Fats help absorb fat-soluble vitamins A, D, E and K.',
            '**Excess intake:** Leads to obesity and overweight.',
            '**Excess intake:** Raises blood cholesterol and increases heart disease risk.',
            '**Nurse\'s role:** Advise patients to limit saturated and trans fats and choose healthy oils.',
          ],
          conclusion: 'Fats are essential in moderation, but excess intake promotes obesity and heart disease.',
          examTip: 'Classify fats, list functions, and state health effects of excess fat intake.',
        },
      },
      {
        q: 'Write short notes on saturated and unsaturated fatty acids.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Fatty acids are classified as saturated or unsaturated based on double bonds.',
          points: [
            '**Saturated fatty acids:** No double bonds between carbon atoms, usually solid, such as butter and coconut oil.',
            '**Unsaturated fatty acids:** Have one or more double bonds, usually liquid, such as olive and sunflower oil.',
            '**Health effect:** Saturated fats can raise blood cholesterol and heart disease risk.',
            '**Health effect:** Unsaturated fats are heart-friendly and help lower bad cholesterol.',
            '**Nurse\'s role:** Advise replacing saturated fats with unsaturated fats in the diet.',
          ],
          conclusion: 'Unsaturated fats are healthier than saturated fats for heart health.',
          examTip: 'Contrast saturated and unsaturated fatty acids with examples and health effects.',
        },
      },
      {
        q: 'Name one food source of omega-3 fatty acids.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Omega-3 fatty acids are essential polyunsaturated fats that support heart and brain health.',
          points: [
            '**Source:** Fatty fish such as salmon, sardines and mackerel are rich in omega-3.',
            '**Other sources:** Flaxseeds, walnuts and chia seeds also contain omega-3.',
          ],
          conclusion: 'Omega-3 fatty acids protect the heart and support brain function.',
          examTip: 'Name one food source such as fatty fish, flaxseeds or walnuts.',
        },
      },
      {
        q: 'State one function of fat in the body.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Fat performs several essential roles in the body.',
          points: [
            '**Energy:** Fat provides concentrated energy, about 9 kcal per gram.',
            '**Insulation:** Fat forms a layer under the skin that preserves body heat.',
          ],
          conclusion: 'Fat supplies energy, insulation and helps absorb vitamins.',
          examTip: 'State one function such as providing energy or insulation.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/food-safety',
    questions: [
      {
        q: 'Define food hygiene. Describe the causes of food contamination and the measures to prevent food-borne illnesses.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Food hygiene means handling, preparing and storing food to keep it safe and prevent illness.',
          points: [
            '**Definition:** Food hygiene is the set of practices that ensure food is safe to eat.',
            '**Biological causes:** Bacteria, viruses and parasites contaminate food through poor handling.',
            '**Chemical causes:** Pesticides, cleaning agents and toxins can contaminate food.',
            '**Physical causes:** Hair, glass, metal or dirt may enter food during preparation.',
            '**Cross-contamination:** Germs spread from raw to cooked food via hands, boards or knives.',
            '**Hand hygiene:** Wash hands with soap before cooking and after handling raw food.',
            '**Safe cooking:** Cook food thoroughly to kill harmful microbes.',
            '**Safe storage:** Keep raw and cooked foods separate; refrigerate perishables promptly.',
            '**Nurse\'s role:** Educate families on safe food handling and hand washing.',
          ],
          conclusion: 'Good food hygiene prevents contamination and protects against food-borne illness.',
          examTip: 'Define food hygiene, list causes of contamination, and give prevention measures.',
        },
      },
      {
        q: 'Write short notes on safe storage of cooked food.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Cooked food must be stored correctly to prevent bacterial growth and spoilage.',
          points: [
            '**Cool quickly:** Cool cooked food within two hours before refrigerating.',
            '**Refrigerate:** Store cooked food at or below 5°C to slow bacterial growth.',
            '**Cover food:** Use lids or containers to protect food from dust and insects.',
            '**Reheat thoroughly:** Heat leftovers until steaming hot before eating.',
            '**Use within time limit:** Consume refrigerated cooked food within two to three days.',
          ],
          conclusion: 'Safe cooling, refrigeration, covering and reheating keep cooked food safe.',
          examTip: 'List cool quickly, refrigerate below 5°C, cover, reheat thoroughly and use within time limit.',
        },
      },
      {
        q: 'Name one common food-borne illness.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Food-borne illnesses are caused by eating food contaminated with microbes or toxins.',
          points: [
            '**Example:** Salmonellosis is a common food-borne illness caused by Salmonella bacteria.',
            '**Other examples:** Cholera, typhoid and botulism are also food-borne diseases.',
          ],
          conclusion: 'Contaminated food can cause diarrhoea, vomiting and serious illness.',
          examTip: 'Name one food-borne illness such as salmonellosis, cholera or typhoid.',
        },
      },
      {
        q: 'State the recommended temperature for refrigerating perishable food.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Refrigeration slows bacterial growth in perishable food.',
          points: [
            '**Recommended temperature:** Perishable food should be refrigerated at or below 5°C.',
            '**Freezer temperature:** The freezer should be at or below -18°C.',
          ],
          conclusion: 'Keeping the refrigerator at 5°C or below keeps food safe longer.',
          examTip: 'State the refrigeration temperature as 5°C or below.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/introduction',
    questions: [
      {
        q: 'Define nutrition and nutrients. Describe the relationship between nutrition and health and state the role of a nurse in nutritional care.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Nutrition is the science of food and how the body uses it to maintain health.',
          points: [
            '**Definition of nutrition:** Nutrition is the process of taking in and using food for growth, energy and repair.',
            '**Definition of nutrients:** Nutrients are chemical substances in food that nourish the body, such as proteins and vitamins.',
            '**Relationship:** Good nutrition supports growth, immunity and healing; poor nutrition causes disease.',
            '**Energy:** Food gives energy for all body activities.',
            '**Immunity:** Adequate nutrients strengthen resistance to infection.',
            '**Wound healing:** Protein and vitamin C help repair tissues after injury or surgery.',
            '**Nurse\'s role:** Assess nutritional status, plan diets, and provide health education.',
            '**Nurse\'s role:** Monitor intake, assist feeding, and refer to a dietitian when needed.',
          ],
          conclusion: 'Good nutrition is the foundation of health, and the nurse plays a key role in nutritional care.',
          examTip: 'Define nutrition and nutrients, explain the nutrition-health link, and state the nurse\'s role.',
        },
      },
      {
        q: 'Write short notes on the classes of nutrients.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Nutrients are grouped into classes based on their chemical nature and function.',
          points: [
            '**Carbohydrates:** Energy-giving nutrients such as sugar and starch.',
            '**Proteins:** Body-building nutrients for growth and repair, such as dal and eggs.',
            '**Fats:** Concentrated energy sources such as oil and ghee.',
            '**Vitamins:** Protective nutrients needed in small amounts, such as vitamin C.',
            '**Minerals:** Regulatory nutrients such as calcium and iron.',
            '**Water:** Essential for transport, temperature control and waste removal.',
            '**Fibre:** Indigestible plant material that aids digestion.',
          ],
          conclusion: 'The six classes of nutrients work together to sustain life and health.',
          examTip: 'List carbohydrates, proteins, fats, vitamins, minerals and water as nutrient classes.',
        },
      },
      {
        q: 'Name one macronutrient and one micronutrient.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Nutrients are divided into macronutrients needed in large amounts and micronutrients needed in small amounts.',
          points: [
            '**Macronutrient:** Protein is one macronutrient needed in large amounts.',
            '**Micronutrient:** Vitamin C is one micronutrient needed in small amounts.',
          ],
          conclusion: 'Macronutrients supply energy and structure; micronutrients regulate body processes.',
          examTip: 'Name one macronutrient (carbohydrate, protein or fat) and one micronutrient (vitamin or mineral).',
        },
      },
      {
        q: 'State one function of nutrition in wound healing.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Good nutrition supplies the building blocks needed to repair damaged tissue.',
          points: [
            '**Protein:** Provides amino acids to build new tissue and form collagen.',
            '**Vitamin C:** Needed for collagen synthesis and wound strength.',
          ],
          conclusion: 'Adequate protein and vitamin C speed up wound healing.',
          examTip: 'State one function such as providing protein for tissue repair.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/minerals',
    questions: [
      {
        q: 'Classify minerals with examples. Describe the functions, sources and deficiency effects of calcium and iron.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Minerals are inorganic elements needed in small amounts for body regulation.',
          points: [
            '**Major minerals:** Needed in larger amounts, such as calcium, phosphorus and sodium.',
            '**Trace minerals:** Needed in tiny amounts, such as iron, zinc and iodine.',
            '**Calcium functions:** Builds bones and teeth, helps muscle contraction and blood clotting.',
            '**Calcium sources:** Milk, curd, cheese and leafy green vegetables.',
            '**Calcium deficiency:** Causes rickets in children and osteomalacia or osteoporosis in adults.',
            '**Iron functions:** Needed to make haemoglobin and carry oxygen in blood.',
            '**Iron sources:** Green leafy vegetables, liver, meat and beans.',
            '**Iron deficiency:** Causes anaemia with fatigue, pallor and breathlessness.',
            '**Nurse\'s role:** Advise iron-rich diets and give iron supplements as prescribed.',
          ],
          conclusion: 'Calcium and iron are vital minerals; deficiency causes bone disease and anaemia.',
          examTip: 'Classify minerals, then cover functions, sources and deficiency effects for calcium and iron.',
        },
      },
      {
        q: 'Write short notes on the role of iodine in the body and the effects of its deficiency.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Iodine is a trace mineral needed to make thyroid hormones.',
          points: [
            '**Role:** Iodine is required for synthesis of thyroxine, which controls metabolism.',
            '**Role:** Thyroid hormones regulate growth, development and body temperature.',
            '**Goitre:** Iodine deficiency causes enlargement of the thyroid gland.',
            '**Cretinism:** Severe deficiency in infancy causes stunted physical and mental growth.',
            '**Prevention:** Use of iodised salt prevents iodine deficiency disorders.',
          ],
          conclusion: 'Iodine supports thyroid function; deficiency causes goitre and cretinism.',
          examTip: 'State iodine\'s role, name goitre and cretinism as deficiency effects, and mention iodised salt.',
        },
      },
      {
        q: 'Name one food source of calcium.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Calcium is found mainly in milk and milk products.',
          points: [
            '**Source:** Milk is a rich food source of calcium.',
            '**Other sources:** Curd, cheese, leafy greens and ragi also contain calcium.',
          ],
          conclusion: 'Calcium-rich foods build strong bones and teeth.',
          examTip: 'Name one food source such as milk, curd, cheese or leafy greens.',
        },
      },
      {
        q: 'State one function of iron in the body.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Iron is an essential mineral for blood formation.',
          points: [
            '**Function:** Iron is needed to form haemoglobin in red blood cells.',
            '**Function:** Haemoglobin carries oxygen from the lungs to all body tissues.',
          ],
          conclusion: 'Iron prevents anaemia by supporting oxygen transport.',
          examTip: 'State one function such as forming haemoglobin or carrying oxygen.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/national-nutrition-programs',
    questions: [
      {
        q: 'Describe any two national nutrition programmes in India. State their objectives, target groups and the nurse’s role in implementing them.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'National nutrition programmes in India aim to reduce malnutrition among vulnerable groups.',
          points: [
            '**Integrated Child Development Services (ICDS):** Provides supplementary nutrition, pre-school education and health services.',
            '**ICDS objective:** Improve nutrition and health of children under six years.',
            '**ICDS target group:** Children 0–6 years, pregnant and lactating women.',
            '**Nurse\'s role in ICDS:** Weigh children, refer malnourished cases, and counsel mothers on feeding.',
            '**Mid-Day Meal Scheme:** Provides free cooked meals in government and aided schools.',
            '**Mid-Day Meal objective:** Improve school attendance and nutrition of schoolchildren.',
            '**Mid-Day Meal target group:** Children studying in classes 1 to 8.',
            '**Nurse\'s role in Mid-Day Meal:** Check meal quality, supervise hygiene, and monitor children\'s health.',
          ],
          conclusion: 'National nutrition programmes reach vulnerable groups and reduce malnutrition through nurse involvement.',
          examTip: 'Describe two programmes with objectives, target groups and the nurse\'s role for each.',
        },
      },
      {
        q: 'Write short notes on the Mid-Day Meal Scheme.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'The Mid-Day Meal Scheme provides free cooked meals to children in government and aided schools.',
          points: [
            '**Objective:** Improve nutrition and school attendance of children.',
            '**Target group:** Children studying in classes 1 to 8.',
            '**Meal:** Provides at least one nutritious meal per school day.',
            '**Benefits:** Reduces hunger, improves concentration and supports growth.',
            '**Nurse\'s role:** Check meal quality, supervise hygiene, and monitor children\'s health.',
          ],
          conclusion: 'The scheme supports nutrition, education and health of schoolchildren.',
          examTip: 'State objective, target group, meal provided, benefits and the nurse\'s role.',
        },
      },
      {
        q: 'Name one national nutrition programme for children under five years.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'India runs nutrition programmes targeting young children.',
          points: [
            '**Programme:** Integrated Child Development Services (ICDS) serves children under five years.',
            '**Services:** It provides supplementary nutrition, immunisation and pre-school education.',
          ],
          conclusion: 'ICDS improves nutrition and development of children below five years.',
          examTip: 'Name ICDS as the national nutrition programme for children under five.',
        },
      },
      {
        q: 'State one objective of the Integrated Child Development Services (ICDS) programme.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'ICDS is a national programme for early childhood care and nutrition.',
          points: [
            '**Objective:** Improve the nutrition and health of children under six years.',
            '**Objective:** Reduce mortality, morbidity, malnutrition and school dropout.',
          ],
          conclusion: 'ICDS supports the health, nutrition and development of young children.',
          examTip: 'State one objective such as improving child nutrition or reducing malnutrition.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/nutrition-assessment',
    questions: [
      {
        q: 'Define nutritional assessment. Describe the methods of assessing nutritional status and state how a nurse interprets the findings.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Nutritional assessment is the systematic collection and interpretation of data to determine nutritional status.',
          points: [
            '**Definition:** Nutritional assessment evaluates whether a person is getting enough nutrients for health.',
            '**Anthropometry:** Measures height, weight, head circumference and skinfold thickness.',
            '**Dietary assessment:** Records food intake using 24-hour recall or food frequency questionnaires.',
            '**Clinical assessment:** Examines for signs such as pallor, oedema and thin hair.',
            '**Laboratory assessment:** Tests blood for haemoglobin, albumin and nutrient levels.',
            '**Interpretation:** Compares measurements with standard reference values for age and sex.',
            '**Nurse\'s role:** Identifies malnutrition, plans a care plan, and refers to a dietitian.',
          ],
          conclusion: 'Nutritional assessment identifies malnutrition early and guides appropriate intervention.',
          examTip: 'Define assessment, list methods with examples, and explain nurse interpretation of findings.',
        },
      },
      {
        q: 'Write short notes on anthropometric measurements used in nutrition assessment.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Anthropometry measures body size and composition to assess nutritional status.',
          points: [
            '**Weight:** Compared with age and height standards to detect underweight or overweight.',
            '**Height:** Measured against age standards to detect stunting.',
            '**Mid-upper arm circumference:** A quick screen for acute malnutrition in children.',
            '**Skinfold thickness:** Estimates body fat at sites such as the triceps.',
            '**Body mass index:** Weight divided by height squared classifies adult weight status.',
          ],
          conclusion: 'Anthropometric measurements are simple tools for screening nutritional status.',
          examTip: 'List weight, height, mid-upper arm circumference, skinfold thickness and BMI.',
        },
      },
      {
        q: 'Name one anthropometric measurement used to assess nutrition.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Anthropometry includes simple body measurements used in nutrition screening.',
          points: [
            '**Measurement:** Weight for age is one anthropometric measurement.',
            '**Other examples:** Height, mid-upper arm circumference and body mass index.',
          ],
          conclusion: 'Body measurements help identify underweight, overweight or stunting.',
          examTip: 'Name one anthropometric measurement such as weight, height or BMI.',
        },
      },
      {
        q: 'State one clinical sign of malnutrition.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Malnutrition produces visible clinical signs on physical examination.',
          points: [
            '**Sign:** Pallor of the face, palms and conjunctiva suggests anaemia or malnutrition.',
            '**Other signs:** Oedema, thin hair, wasted muscles and protruding abdomen.',
          ],
          conclusion: 'Recognising clinical signs prompts timely nutritional assessment and care.',
          examTip: 'State one sign such as pallor, oedema or muscle wasting.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/proteins',
    questions: [
      {
        q: 'Classify proteins with food sources. Describe the functions of protein and state the recommended daily protein intake for an adult.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Proteins are body-building nutrients made of amino acids, classified by source and completeness.',
          points: [
            '**Complete proteins:** Contain all essential amino acids, such as milk, eggs, meat and fish.',
            '**Incomplete proteins:** Lack one or more essential amino acids, such as pulses and cereals.',
            '**Functions:** Protein builds and repairs body tissues such as muscle and skin.',
            '**Functions:** Protein forms enzymes, hormones and antibodies.',
            '**Functions:** Protein helps maintain fluid balance and transports substances.',
            '**RDA:** An adult needs about 0.8–1 gram of protein per kilogram of body weight per day.',
            '**RDA:** This is roughly 45–60 grams per day for most adults.',
            '**Nurse\'s role:** Assess protein intake and advise protein-rich foods for healing.',
          ],
          conclusion: 'Proteins build and repair the body, and adequate intake prevents deficiency.',
          examTip: 'Classify proteins with food sources, state functions, and give the adult daily protein requirement.',
        },
      },
      {
        q: 'Write short notes on complete and incomplete proteins.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Proteins are classified as complete or incomplete based on their essential amino acid content.',
          points: [
            '**Complete proteins:** Contain all essential amino acids, such as eggs, milk, meat and fish.',
            '**Incomplete proteins:** Lack one or more essential amino acids, such as pulses, nuts and cereals.',
            '**Combination:** Combining incomplete proteins, such as rice and dal, improves protein quality.',
            '**Importance:** Complete proteins support growth and tissue repair better.',
            '**Nurse\'s role:** Advise patients to include complete proteins or combine plant proteins.',
          ],
          conclusion: 'Complete proteins provide all essential amino acids for growth and repair.',
          examTip: 'Define complete and incomplete proteins, give examples, and mention protein combining.',
        },
      },
      {
        q: 'Name one complete protein food.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Complete proteins contain all essential amino acids needed by the body.',
          points: [
            '**Example:** Egg is one complete protein food.',
            '**Other examples:** Milk, meat, fish and cheese are also complete proteins.',
          ],
          conclusion: 'Complete proteins supply all essential amino acids.',
          examTip: 'Name one complete protein food such as egg, milk or meat.',
        },
      },
      {
        q: 'State one function of protein in the body.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Protein performs vital roles in growth, repair and body regulation.',
          points: [
            '**Function:** Protein builds and repairs tissues such as muscle and skin.',
            '**Function:** Protein forms enzymes, hormones and antibodies.',
          ],
          conclusion: 'Protein is essential for tissue building and body defence.',
          examTip: 'State one function such as building and repairing tissues.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/therapeutic-diets',
    questions: [
      {
        q: 'Define therapeutic diet. Describe the types of therapeutic diets used in hospitals and state the nurse’s responsibility in diet therapy.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'A therapeutic diet is a meal plan modified to treat a specific medical condition.',
          points: [
            '**Definition:** A therapeutic diet is a diet planned to meet the nutritional needs of a disease condition.',
            '**Regular diet:** Normal diet for patients without restrictions.',
            '**Soft diet:** Soft, easily chewed food for patients with chewing or swallowing problems.',
            '**Liquid diet:** Fluids only, such as clear liquid or full liquid diet, for surgery or illness.',
            '**Diabetic diet:** Controlled carbohydrate and calorie intake for blood sugar management.',
            '**Salt-restricted diet:** Low sodium for hypertension and oedema.',
            '**Nurse\'s responsibility:** Explain the diet, serve correct meals, and monitor intake.',
            '**Nurse\'s responsibility:** Report poor intake and coordinate with the dietitian.',
          ],
          conclusion: 'Therapeutic diets support treatment and recovery through modified nutrition.',
          examTip: 'Define therapeutic diet, list types, and state the nurse\'s responsibility in diet therapy.',
        },
      },
      {
        q: 'Write short notes on the diabetic diet.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'A diabetic diet controls blood glucose through balanced meals and timing.',
          points: [
            '**Carbohydrate control:** Distribute carbohydrates evenly across meals to avoid glucose spikes.',
            '**Regular meals:** Eat meals and snacks at fixed times each day.',
            '**Fibre:** Include whole grains, vegetables and pulses for slow glucose release.',
            '**Limit sugar:** Avoid sweets, sugary drinks and refined flour.',
            '**Nurse\'s role:** Teach meal timing, monitor blood glucose, and observe for hypoglycaemia.',
          ],
          conclusion: 'A diabetic diet stabilises blood sugar and prevents complications.',
          examTip: 'Mention carbohydrate control, regular meals, fibre and sugar restriction.',
        },
      },
      {
        q: 'Name one condition for which a soft diet is advised.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'A soft diet is advised when chewing or swallowing is difficult.',
          points: [
            '**Condition:** A soft diet is advised after dental surgery or oral wounds.',
            '**Other conditions:** It is also used for sore throat, dysphagia or after gastrointestinal surgery.',
          ],
          conclusion: 'A soft diet provides nutrition while being easy to chew and swallow.',
          examTip: 'Name one condition such as dental surgery or dysphagia.',
        },
      },
      {
        q: 'State one principle of planning a therapeutic diet.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Therapeutic diets are planned to meet the needs of a specific disease.',
          points: [
            '**Principle:** Meet the patient\'s energy and nutrient needs while restricting harmful foods.',
            '**Principle:** Adjust texture, consistency and meal timing to the condition.',
          ],
          conclusion: 'Therapeutic diet planning supports treatment and recovery.',
          examTip: 'State one principle such as meeting nutrient needs or adjusting texture.',
        },
      },
    ],
  },
  {
    chapter: 'sem-2/applied-nutrition/vitamins',
    questions: [
      {
        q: 'Classify vitamins with examples. Describe the functions, sources and deficiency diseases of vitamin C and vitamin D.',
        marks: 10,
        type: 'essay',
        answer: {
          intro: 'Vitamins are protective organic nutrients needed in small amounts, classified as fat-soluble or water-soluble.',
          points: [
            '**Fat-soluble vitamins:** Vitamins A, D, E and K dissolve in fat and are stored in the body.',
            '**Water-soluble vitamins:** Vitamin C and B-complex dissolve in water and are not stored much.',
            '**Vitamin C functions:** Needed for collagen formation, wound healing and immunity.',
            '**Vitamin C sources:** Citrus fruits, amla, guava and tomatoes.',
            '**Vitamin C deficiency:** Causes scurvy with bleeding gums and poor wound healing.',
            '**Vitamin D functions:** Helps absorb calcium and phosphorus for strong bones.',
            '**Vitamin D sources:** Sunlight, fish liver oil, fortified milk and egg yolk.',
            '**Vitamin D deficiency:** Causes rickets in children and osteomalacia in adults.',
            '**Nurse\'s role:** Advise vitamin-rich foods and supplements as prescribed.',
          ],
          conclusion: 'Vitamins C and D prevent deficiency diseases such as scurvy and rickets.',
          examTip: 'Classify vitamins, then cover functions, sources and deficiency diseases of vitamins C and D.',
        },
      },
      {
        q: 'Write short notes on the fat-soluble vitamins.',
        marks: 5,
        type: 'short-note',
        answer: {
          intro: 'Fat-soluble vitamins dissolve in fat and are stored in the liver and fatty tissues.',
          points: [
            '**Vitamin A:** Needed for vision and immunity; found in carrots, liver and milk.',
            '**Vitamin D:** Needed for calcium absorption; made by sunlight on skin.',
            '**Vitamin E:** Acts as an antioxidant; found in vegetable oils and nuts.',
            '**Vitamin K:** Needed for blood clotting; found in green leafy vegetables.',
            '**Storage:** Excess is stored, so toxicity can occur with high supplements.',
          ],
          conclusion: 'Fat-soluble vitamins A, D, E and K support vision, bones, protection and clotting.',
          examTip: 'List vitamins A, D, E and K with one function each.',
        },
      },
      {
        q: 'Name one food source of vitamin C.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Vitamin C is found in fresh fruits and vegetables.',
          points: [
            '**Source:** Amla (Indian gooseberry) is a rich source of vitamin C.',
            '**Other sources:** Oranges, lemons, guava and tomatoes also contain vitamin C.',
          ],
          conclusion: 'Vitamin C-rich foods prevent scurvy and support immunity.',
          examTip: 'Name one food source such as amla, orange or lemon.',
        },
      },
      {
        q: 'State one function of vitamin D in the body.',
        marks: 3,
        type: 'short-answer',
        answer: {
          intro: 'Vitamin D is essential for bone health.',
          points: [
            '**Function:** Vitamin D helps the body absorb calcium and phosphorus.',
            '**Function:** It supports bone mineralisation and prevents weak bones.',
          ],
          conclusion: 'Vitamin D keeps bones strong by regulating calcium absorption.',
          examTip: 'State one function such as helping calcium absorption.',
        },
      },
    ],
  },
];
