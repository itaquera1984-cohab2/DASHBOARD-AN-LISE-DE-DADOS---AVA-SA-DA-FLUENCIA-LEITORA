import React, { useState, useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { SchoolData } from '../types';
import { ArrowUpDown, AlertTriangle, TrendingUp, Search, School, Trophy, ShieldCheck, X, FileText, Download } from 'lucide-react';
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { BRASAO_BASE64 } from '../src/assets/brasao';

// MUNICIPAL BENCHMARK (CONSTANTS)
export const MUNICIPAL_AVG = {
  n1: 0.8,
  n2: 1.5,
  n3: 2.0,
  n4: 11.3,
  beginner: 43.6,
  fluent: 40.8
};

// SECTOR MAPPING (Duplicated for Report Context)
const SECTOR_MAPPING_REF: Record<string, string[]> = {
  "SETOR 1": ["ANDRE FRANCO MONTORO", "ARANTES VASQUES", "DULCE PEDROSA", "GILDA PIORINI", "MARIA ZARA", "MOACYR DE ALMEIDA", "PAULO FREIRE"],
  "SETOR 4": ["MARIA APARECIDA CAMARGO", "AUGUSTO CESAR", "DONA MINICA", "FELIX ADIB", "MARIO ANTONIO BONOTTI", "ORLANDO PIRES"],
  "SETOR 5": ["ANGELO PAZ", "ELIAS BARGIS", "JOAO KOLENDA", "MADALENA", "REGINA CELIA", "VITO ARDITO"],
  "SETOR 7": ["ALEXANDRE MACHADO", "ARTHUR DE ANDRADE", "JOAO CESARIO", "MARIA HELENA", "RUTH AZEVEDO", "YVONE"],
  "SETOR 9": ["FRANCISCO DE ASSIS", "JOAQUIM PEREIRA", "LAURO VICENTE", "MARIO DE ASSIS", "RACHEL DE AGUIAR", "SEU JUQUINHA"],
  "SETOR 10": ["ABDIAS", "ISABEL DO CARMO", "JULIETA REALE", "ODETE", "PADRE ZEZINHO", "SERAFIM"]
};

// FULL SCHOOL DATABASE EXTRACTED FROM IMAGES
export const SCHOOLS_DB: SchoolData[] = [
  { name: "EM PROFA MARIA MADUREIRA SALGADO DONA MINICA", predicted: 17, evaluated: 17, participation: 100, preReaderTotal: 0, n1: 0, n2: 0, n3: 0, n4: 0, beginner: 82.4, fluent: 17.6 },
  { name: "ESCOLA MUN PADRE MARIO ANTONIO BONOTTI REDENTORISTA", predicted: 51, evaluated: 51, participation: 100, preReaderTotal: 11.8, n1: 3.9, n2: 0, n3: 0, n4: 7.8, beginner: 33.3, fluent: 54.9 },
  { name: "ESCOLA MUNICIPAL ABDIAS JUNIOR SANTIAGO E SILVA", predicted: 47, evaluated: 41, participation: 87.2, preReaderTotal: 0, n1: 0, n2: 0, n3: 0, n4: 0, beginner: 63.4, fluent: 36.6 },
  { name: "ESCOLA MUNICIPAL ARTHUR DE ANDRADE", predicted: 69, evaluated: 67, participation: 97.1, preReaderTotal: 14.9, n1: 1.5, n2: 1.5, n3: 0, n4: 11.9, beginner: 41.8, fluent: 43.3 },
  { name: "ESCOLA MUNICIPAL DOUTOR ANGELO PAZ DA SILVA", predicted: 48, evaluated: 47, participation: 97.9, preReaderTotal: 4.3, n1: 0, n2: 0, n3: 2.1, n4: 2.1, beginner: 46.8, fluent: 48.9 },
  { name: "ESCOLA MUNICIPAL DR ANDRE FRANCO MONTORO", predicted: 44, evaluated: 44, participation: 100, preReaderTotal: 13.6, n1: 0, n2: 0, n3: 0, n4: 13.6, beginner: 50, fluent: 36.4 },
  { name: "ESCOLA MUNICIPAL DR FRANCISCO DE ASSIS CESAR", predicted: 46, evaluated: 45, participation: 97.8, preReaderTotal: 8.9, n1: 0, n2: 0, n3: 0, n4: 8.9, beginner: 57.8, fluent: 33.3 },
  { name: "ESCOLA MUNICIPAL DULCE PEDROSA ROMEIRO GUIMARAES", predicted: 20, evaluated: 20, participation: 100, preReaderTotal: 0, n1: 0, n2: 0, n3: 0, n4: 0, beginner: 15, fluent: 85 },
  { name: "ESCOLA MUNICIPAL JOAO CESARIO", predicted: 101, evaluated: 101, participation: 100, preReaderTotal: 21.8, n1: 2, n2: 2, n3: 2, n4: 15.8, beginner: 50.5, fluent: 27.7 },
  { name: "ESCOLA MUNICIPAL JOAO KOLENDA LEMOS", predicted: 76, evaluated: 75, participation: 98.7, preReaderTotal: 24, n1: 0, n2: 1.3, n3: 6.7, n4: 16, beginner: 46.7, fluent: 29.3 },
  { name: "ESCOLA MUNICIPAL JOSE GONCALVES DA SILVA SEU JUQUINHA", predicted: 47, evaluated: 45, participation: 95.7, preReaderTotal: 15.6, n1: 0, n2: 2.2, n3: 2.2, n4: 11.1, beginner: 26.7, fluent: 57.8 },
  { name: "ESCOLA MUNICIPAL PADRE ZEZINHO", predicted: 45, evaluated: 45, participation: 100, preReaderTotal: 11.1, n1: 0, n2: 0, n3: 0, n4: 11.1, beginner: 44.4, fluent: 44.4 },
  { name: "ESCOLA MUNICIPAL PROF LAURO VICENTE DE AZEVEDO", predicted: 40, evaluated: 38, participation: 95, preReaderTotal: 23.7, n1: 0, n2: 5.3, n3: 2.6, n4: 15.8, beginner: 57.9, fluent: 18.4 },
  { name: "ESCOLA MUNICIPAL PROFA MADALENA CALTABIANO SALUM BENJAMIM", predicted: 43, evaluated: 43, participation: 100, preReaderTotal: 27.9, n1: 2.3, n2: 2.3, n3: 2.3, n4: 20.9, beginner: 20.9, fluent: 51.2 },
  { name: "ESCOLA MUNICIPAL PROFA MARIA APARECIDA ARANTES VASQUES", predicted: 44, evaluated: 43, participation: 97.7, preReaderTotal: 0, n1: 0, n2: 0, n3: 0, n4: 0, beginner: 41.9, fluent: 58.1 },
  { name: "ESCOLA MUNICIPAL PROFA MARIA APARECIDA CAMARGO DE SOUZA", predicted: 3, evaluated: 3, participation: 100, preReaderTotal: 33.3, n1: 33.3, n2: 0, n3: 0, n4: 0, beginner: 66.7, fluent: 0 },
  { name: "ESCOLA MUNICIPAL PROFA MARIA HELENA RIBEIRO VILELA", predicted: 36, evaluated: 35, participation: 97.2, preReaderTotal: 11.4, n1: 0, n2: 0, n3: 8.6, n4: 2.9, beginner: 60, fluent: 28.6 },
  { name: "ESCOLA MUNICIPAL PROFA MARIA ZARA MINE RENOLDI DOS SANTOS", predicted: 40, evaluated: 40, participation: 100, preReaderTotal: 5, n1: 0, n2: 0, n3: 0, n4: 5, beginner: 47.5, fluent: 47.5 },
  { name: "ESCOLA MUNICIPAL PROFA ODETE CORREA MADUREIRA", predicted: 41, evaluated: 39, participation: 95.1, preReaderTotal: 10.3, n1: 0, n2: 0, n3: 0, n4: 10.3, beginner: 41, fluent: 48.7 },
  { name: "ESCOLA MUNICIPAL PROFA RACHEL DE AGUIAR LOBERTO", predicted: 67, evaluated: 64, participation: 95.5, preReaderTotal: 31.3, n1: 1.6, n2: 4.7, n3: 4.7, n4: 20.3, beginner: 48.4, fluent: 20.3 },
  { name: "ESCOLA MUNICIPAL PROFA REGINA CELIA MADUREIRA DE SOUZA LIMA", predicted: 70, evaluated: 65, participation: 92.9, preReaderTotal: 16.9, n1: 0, n2: 0, n3: 1.5, n4: 15.4, beginner: 60, fluent: 23.1 },
  { name: "ESCOLA MUNICIPAL PROFESSOR ALEXANDRE MACHADO SALGADO", predicted: 62, evaluated: 62, participation: 100, preReaderTotal: 17.7, n1: 1.6, n2: 1.6, n3: 4.8, n4: 9.7, beginner: 37.1, fluent: 45.2 },
  { name: "ESCOLA MUNICIPAL PROFESSOR AUGUSTO CESAR RIBEIRO", predicted: 23, evaluated: 23, participation: 100, preReaderTotal: 4.3, n1: 0, n2: 0, n3: 0, n4: 4.3, beginner: 43.5, fluent: 52.2 },
  { name: "ESCOLA MUNICIPAL PROFESSOR ELIAS BARGIS MATHIAS", predicted: 84, evaluated: 82, participation: 97.6, preReaderTotal: 28, n1: 0, n2: 9.8, n3: 1.2, n4: 17.1, beginner: 58.5, fluent: 13.4 },
  { name: "ESCOLA MUNICIPAL PROFESSOR FELIX ADIB MIGUEL", predicted: 40, evaluated: 40, participation: 100, preReaderTotal: 7.5, n1: 0, n2: 0, n3: 5, n4: 2.5, beginner: 35, fluent: 57.5 },
  { name: "ESCOLA MUNICIPAL PROFESSOR JOAQUIM PEREIRA DA SILVA", predicted: 134, evaluated: 132, participation: 98.5, preReaderTotal: 9.8, n1: 0, n2: 0, n3: 2.3, n4: 7.6, beginner: 29.5, fluent: 60.6 },
  { name: "ESCOLA MUNICIPAL PROFESSOR MARIO DE ASSIS CESAR", predicted: 57, evaluated: 57, participation: 100, preReaderTotal: 15.8, n1: 0, n2: 1.8, n3: 0, n4: 14, beginner: 49.1, fluent: 35.1 },
  { name: "ESCOLA MUNICIPAL PROFESSOR MOACYR DE ALMEIDA", predicted: 28, evaluated: 28, participation: 100, preReaderTotal: 7.1, n1: 0, n2: 0, n3: 3.6, n4: 3.6, beginner: 53.6, fluent: 39.3 },
  { name: "ESCOLA MUNICIPAL PROFESSOR ORLANDO PIRES", predicted: 33, evaluated: 33, participation: 100, preReaderTotal: 21.2, n1: 3, n2: 0, n3: 6.1, n4: 12.1, beginner: 45.5, fluent: 33.3 },
  { name: "ESCOLA MUNICIPAL PROFESSOR PAULO FREIRE", predicted: 12, evaluated: 12, participation: 100, preReaderTotal: 8.3, n1: 0, n2: 0, n3: 0, n4: 8.3, beginner: 25, fluent: 66.7 },
  { name: "ESCOLA MUNICIPAL PROFESSORA GILDA PIORINI MOLICA", predicted: 34, evaluated: 34, participation: 100, preReaderTotal: 8.8, n1: 2.9, n2: 2.9, n3: 0, n4: 2.9, beginner: 38.2, fluent: 52.9 },
  { name: "ESCOLA MUNICIPAL PROFESSORA ISABEL DO CARMO NOGUEIRA", predicted: 79, evaluated: 78, participation: 98.7, preReaderTotal: 9, n1: 0, n2: 0, n3: 0, n4: 9, beginner: 23.1, fluent: 67.9 },
  { name: "ESCOLA MUNICIPAL PROFESSORA JULIETA REALE VIEIRA", predicted: 36, evaluated: 35, participation: 97.2, preReaderTotal: 42.9, n1: 2.9, n2: 0, n3: 0, n4: 40, beginner: 42.9, fluent: 14.3 },
  { name: "ESCOLA MUNICIPAL PROFESSORA RUTH AZEVEDO ROMEIRO", predicted: 36, evaluated: 35, participation: 97.2, preReaderTotal: 22.9, n1: 2.9, n2: 0, n3: 0, n4: 20, beginner: 48.6, fluent: 28.6 },
  { name: "ESCOLA MUNICIPAL PROFESSORA YVONE APPARECIDA ARANTES CORREA", predicted: 16, evaluated: 16, participation: 100, preReaderTotal: 31.3, n1: 6.3, n2: 6.3, n3: 0, n4: 18.8, beginner: 56.3, fluent: 12.5 },
  { name: "ESCOLA MUNICIPAL SERAFIM FERREIRA SR SARA", predicted: 60, evaluated: 58, participation: 96.7, preReaderTotal: 13.8, n1: 0, n2: 1.7, n3: 1.7, n4: 10.3, beginner: 36.2, fluent: 50 },
  { name: "ESCOLA MUNICIPAL VITO ARDITO", predicted: 44, evaluated: 44, participation: 100, preReaderTotal: 27.3, n1: 0, n2: 4.5, n3: 6.8, n4: 15.9, beginner: 38.6, fluent: 34.1 },
];

// Helper to calculate IFL for sorting
export const calculateIFL = (s: SchoolData) => {
  return ((s.n1 * 0) + (s.n2 * 1) + (s.n3 * 2.5) + (s.n4 * 4) + (s.beginner * 6) + (s.fluent * 10)) / 100;
};

// Helper to find sector
const getSchoolSector = (schoolName: string) => {
  for (const [sector, schools] of Object.entries(SECTOR_MAPPING_REF)) {
    if (schools.some(s => schoolName.toUpperCase().includes(s))) {
      return sector;
    }
  }
  return "NÃO IDENTIFICADO";
};

// Helper to calculate Sector Averages
const calculateSectorAverage = (sectorName: string) => {
  const searchTerms = SECTOR_MAPPING_REF[sectorName] || [];
  const schools = SCHOOLS_DB.filter(school => 
    searchTerms.some(term => school.name.toUpperCase().includes(term))
  );

  if (schools.length === 0) return 0;
  
  const totalIFL = schools.reduce((acc, s) => acc + calculateIFL(s), 0);
  return totalIFL / schools.length;
};

type SortKey = 'name' | 'ifl' | 'participation' | 'fluent' | 'n1n2';

const SchoolPerformance: React.FC = () => {
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>(SCHOOLS_DB[0].name);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('ifl');
  const [sortDesc, setSortDesc] = useState(true);

  // Filter schools based on search
  const filteredSchools = useMemo(() => {
    return SCHOOLS_DB.filter(school => 
      school.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Selected School Data
  const selectedSchool = SCHOOLS_DB.find(s => s.name === selectedSchoolId) || SCHOOLS_DB[0];

  // Chart Data Construction
  const chartData = [
    { name: 'Nível 1', Municipal: MUNICIPAL_AVG.n1, Escola: selectedSchool.n1 },
    { name: 'Nível 2', Municipal: MUNICIPAL_AVG.n2, Escola: selectedSchool.n2 },
    { name: 'Nível 3', Municipal: MUNICIPAL_AVG.n3, Escola: selectedSchool.n3 },
    { name: 'Nível 4', Municipal: MUNICIPAL_AVG.n4, Escola: selectedSchool.n4 },
    { name: 'Iniciante', Municipal: MUNICIPAL_AVG.beginner, Escola: selectedSchool.beginner },
    { name: 'Fluente', Municipal: MUNICIPAL_AVG.fluent, Escola: selectedSchool.fluent },
  ];

  // Gap Analysis
  const fluencyDiff = selectedSchool.fluent - MUNICIPAL_AVG.fluent;
  const criticalDiff = (selectedSchool.n1 + selectedSchool.n2) - (MUNICIPAL_AVG.n1 + MUNICIPAL_AVG.n2);

  // Sorting Logic
  const sortedSchools = useMemo(() => {
    const sorted = [...SCHOOLS_DB].sort((a, b) => {
      let valA, valB;
      switch (sortKey) {
        case 'ifl':
          valA = calculateIFL(a);
          valB = calculateIFL(b);
          break;
        case 'participation':
          valA = a.participation;
          valB = b.participation;
          break;
        case 'fluent':
          valA = a.fluent;
          valB = b.fluent;
          break;
        case 'n1n2':
          valA = a.n1 + a.n2;
          valB = b.n1 + b.n2;
          break;
        default:
          valA = a.name;
          valB = b.name;
      }
      return sortDesc ? (valA > valB ? -1 : 1) : (valA > valB ? 1 : -1);
    });
    return sorted;
  }, [sortKey, sortDesc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDesc(!sortDesc);
    } else {
      setSortKey(key);
      setSortDesc(true);
    }
  };

  // --- ACTIONS ---
  
  const handleSelectSchool = (schoolName: string) => {
    setSelectedSchoolId(schoolName);
    setSearchTerm(''); 
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (filteredSchools.length > 0) {
        handleSelectSchool(filteredSchools[0].name);
      }
    }
  };

  // --- PDF GENERATION LOGIC ---
  const generateIndividualPDF = () => {
    try {
      const doc = new jsPDF();
    const sector = getSchoolSector(selectedSchool.name);
    const sectorAvg = calculateSectorAverage(sector);
    const schoolIFL = calculateIFL(selectedSchool);
    const municipalIFL = 6.4; // Approx derived from mock data avg

    // --- COLORS ---
    const primaryColor = [37, 99, 235]; // Blue 600
    const darkColor = [31, 41, 55]; // Gray 800
    const dangerColor = [220, 38, 38]; // Red 600
    const successColor = [5, 150, 105]; // Emerald 600
    const warningColor = [234, 179, 8]; // Yellow 500
    const whiteColor = [255, 255, 255];

    // --- PAGE LAYOUT CONSTANTS (A4: 210mm x 297mm) ---
    const pageH = 297;
    const pageW = 210;
    
    // ZONES (Fixed Heights)
    const topBlockH = pageH * 0.25;      // ~74.25mm
    const centerBlockH = pageH * 0.60;   // ~178.2mm
    const bottomBlockH = pageH * 0.15;   // ~44.55mm

    // --- HEADER INSTITUCIONAL (Inside Top Block) ---
    // Background header strip (Fixed 80px approx 28mm)
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageW, 28, 'F'); 
    
    // Brasão (Embedded Base64)
    // Force 60px height (approx 21mm)
    doc.addImage(BRASAO_BASE64, 'PNG', 170, 5, 21, 21);

    // Textos Institucionais
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("SECRETARIA MUNICIPAL DE EDUCAÇÃO", 105, 15, { align: 'center' });
    
    doc.setFontSize(11);
    doc.text("GRUPO DE TRABALHO - AFERIÇÃO DE DADOS E", 105, 22, { align: 'center' });
    doc.text("MONITORAMENTO DA APRENDIZAGEM - ADE", 105, 27, { align: 'center' });

    // Linha divisória
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.5);
    doc.line(15, 35, 195, 35);

    // --- SCHOOL INFO ---
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 0, 0);
    doc.text(selectedSchool.name, 105, 45, { align: 'center' });
    
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(50, 50, 50);
    doc.text(`Setor: ${sector}   |   Participação: ${selectedSchool.participation}%`, 105, 51, { align: 'center' });

    // --- PERFORMANCE SUMMARY CARDS (IFL) ---
    const cardsY = 60;
    const cardH = 25; // Reduced height
    
    const drawCard = (x: number, title: string, value: string, valueColor: number[], comparisonVal?: number, isInverse: boolean = false) => {
        // Card Box
        doc.setDrawColor(220, 220, 220);
        doc.setFillColor(255, 255, 255);
        doc.roundedRect(x, cardsY, 55, cardH, 2, 2, 'FD');
        
        // Title
        doc.setFontSize(8); // Smaller
        doc.setTextColor(100, 100, 100);
        doc.setFont("helvetica", "normal");
        doc.text(title, x + 27.5, cardsY + 8, { align: 'center' });
        
        // Value
        doc.setFontSize(14); // Smaller
        doc.setTextColor(valueColor[0], valueColor[1], valueColor[2]);
        doc.setFont("helvetica", "bold");
        doc.text(value, x + 27.5, cardsY + 18, { align: 'center' });

        // Micro-legend (Variation)
        if (comparisonVal !== undefined) {
             const currentVal = parseFloat(value);
             const diff = currentVal - comparisonVal;
             const isPositive = diff > 0;
             const isGood = isInverse ? !isPositive : isPositive;
             let symbol = isPositive ? "↑" : "↓";
             doc.setFontSize(6);
             if (Math.abs(diff) >= 0.01) {
                 doc.setTextColor(isGood ? successColor[0] : dangerColor[0], isGood ? successColor[1] : dangerColor[1], isGood ? successColor[2] : dangerColor[2]);
                 doc.text(`${symbol} ${Math.abs(diff).toFixed(1)}`, x + 50, cardsY + 18, { align: 'right' });
             }
        }
    };

    drawCard(15, "IFL Escola", schoolIFL.toFixed(2), primaryColor, municipalIFL);
    drawCard(77.5, "Média do Setor", sectorAvg.toFixed(2), darkColor);
    drawCard(140, "Média Municipal", municipalIFL.toFixed(2), darkColor);

    // --- INSIGHT PANELS ---
    const insightsY = 90;
    const boxWidth = 85;
    const boxHeight = 35; // Reduced

    // Logic for Box 1 (Base Focus: N1+N2)
    const criticalSum = selectedSchool.n1 + selectedSchool.n2;
    const muniCritical = MUNICIPAL_AVG.n1 + MUNICIPAL_AVG.n2;
    const isCriticalBad = criticalSum > muniCritical; 
    const criticalDiff = criticalSum - muniCritical;
    
    // Logic for Box 2 (Top Focus: Fluency)
    const fluency = selectedSchool.fluent;
    const fluencyTarget = 70; 
    const fluencyGap = fluencyTarget - fluency;

    // Helper to draw Insight Box
    const drawInsightBox = (x: number, title: string, mainStat: string, subText: string, statusColor: number[]) => {
        doc.setDrawColor(statusColor[0], statusColor[1], statusColor[2]);
        doc.setLineWidth(0.5);
        doc.setFillColor(255, 255, 255); 
        doc.roundedRect(x, insightsY, boxWidth, boxHeight, 2, 2, 'FD');
        
        // Header Strip
        doc.setFillColor(statusColor[0], statusColor[1], statusColor[2]);
        doc.rect(x, insightsY, boxWidth, 6, 'F');
        
        // Title White
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(8);
        doc.setFont("helvetica", "bold");
        doc.text(title, x + boxWidth/2, insightsY + 4.5, { align: 'center' });

        // Main Stat
        doc.setTextColor(statusColor[0], statusColor[1], statusColor[2]);
        doc.setFontSize(14);
        doc.text(mainStat, x + boxWidth/2, insightsY + 16, { align: 'center' });

        // Subtext
        doc.setTextColor(80, 80, 80);
        doc.setFontSize(7);
        doc.setFont("helvetica", "normal");
        const splitText = doc.splitTextToSize(subText, boxWidth - 6);
        doc.text(splitText, x + boxWidth/2, insightsY + 24, { align: 'center' });
    };

    // Box 1
    let box1Color = successColor;
    let box1Status = "CONTROLADO";
    if (criticalSum > 15) { box1Color = dangerColor; box1Status = "ALERTA CRÍTICO"; }
    else if (criticalSum > muniCritical) { box1Color = warningColor; box1Status = "ATENÇÃO"; }
    const box1Text = criticalSum > muniCritical 
        ? `Índice ${criticalDiff.toFixed(1)}% superior à média municipal.`
        : `Índice ${Math.abs(criticalDiff).toFixed(1)}% inferior à média municipal.`;
    drawInsightBox(15, `FOCO NA BASE (N1+N2) - ${box1Status}`, `${criticalSum.toFixed(1)}%`, box1Text, box1Color);

    // Box 2
    let box2Color = darkColor;
    let box2Status = "EM MONITORAMENTO";
    if (fluency > 50) { box2Color = successColor; box2Status = "BOM DESEMPENHO"; }
    if (fluency < 30) { box2Color = warningColor; box2Status = "ABAIXO DA META"; }
    const box2Text = fluencyGap > 0 
        ? `Faltam ${fluencyGap.toFixed(1)}% para atingir a meta.`
        : `Meta de excelência superada em ${Math.abs(fluencyGap).toFixed(1)}%.`;
    drawInsightBox(110, `FOCO NO TOPO (FLUÊNCIA) - ${box2Status}`, `${fluency.toFixed(1)}%`, box2Text, box2Color);

    // --- CHART TITLE ---
    // Fixed 20px below Insight Panels
    const titleY = insightsY + boxHeight + 20; // 90 + 35 + 20 = 145
    doc.setTextColor(30, 30, 30);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Comparativo de Proficiência por Nível", 105, titleY, { align: 'center' });

    // --- CENTRAL BLOCK (CHART) ---
    // Chart occupies the Central Block (60% of page = 178mm).
    // Let's start chart drawing area below the title.
    const chartTopY = titleY + 10; // 155
    // Bottom Block starts at 297 * 0.85 = 252.45mm
    // So Chart Area is from 155 to 252.
    // Height available = ~97mm.
    
    const chartX = 25;
    const chartW = 160;
    const chartBottomY = 252 - 10; // Anchor X-axis slightly above the footer zone start
    const chartH = chartBottomY - chartTopY; // ~87mm

    // Axis
    doc.setDrawColor(200);
    doc.setLineWidth(0.5);
    doc.line(chartX, chartTopY, chartX, chartBottomY); // Y Axis
    doc.line(chartX, chartBottomY, chartX + chartW, chartBottomY); // X Axis

    // Y-Axis Labels (0% to 100%)
    doc.setFontSize(8);
    doc.setTextColor(150); 
    doc.setFont("helvetica", "normal");
    for(let i = 0; i <= 5; i++) {
        const yPos = chartTopY + (chartH * (i/5));
        // Draw small tick
        doc.line(chartX - 1, yPos, chartX, yPos);
        // Label - Indented 10px
        doc.text(`${100 - (i*20)}%`, chartX - 10, yPos + 2, { align: 'right' });
    }
    
    // Data Plotting
    const labels = ['N1', 'N2', 'N3', 'N4', 'Inic.', 'Fluente'];
    const schoolValues = [selectedSchool.n1, selectedSchool.n2, selectedSchool.n3, selectedSchool.n4, selectedSchool.beginner, selectedSchool.fluent];
    const muniValues = [MUNICIPAL_AVG.n1, MUNICIPAL_AVG.n2, MUNICIPAL_AVG.n3, MUNICIPAL_AVG.n4, MUNICIPAL_AVG.beginner, MUNICIPAL_AVG.fluent];
    const stepX = chartW / (labels.length - 1);

    // Helper to draw smooth lines
    const drawSmoothPath = (points: {x: number, y: number}[], color: number[], lineWidth: number, isDotted: boolean = false) => {
        const docAny = doc as any;
        docAny.setDrawColor(color[0], color[1], color[2]);
        docAny.setLineWidth(lineWidth);
        docAny.setFillColor(255, 255, 255); 
        
        if (docAny.setLineDash) {
             docAny.setLineDash(isDotted ? [1, 1] : [], 0);
        } else if (docAny.setLineDashPattern) {
             docAny.setLineDashPattern(isDotted ? [1, 1] : [], 0);
        }

        if (points.length < 2) return;

        if (docAny.moveTo) {
             docAny.moveTo(points[0].x, points[0].y);
        }
        
        for (let i = 0; i < points.length - 1; i++) {
            const p0 = points[i];
            const p1 = points[i + 1];
            const cp1x = p0.x + (stepX * 0.4);
            const cp1y = p0.y;
            const cp2x = p1.x - (stepX * 0.4);
            const cp2y = p1.y;
            
            if (docAny.curveTo) {
                docAny.curveTo(cp1x, cp1y, cp2x, cp2y, p1.x, p1.y);
            } else if (docAny.bezierCurveTo) {
                docAny.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p1.x, p1.y);
            }
        }
        docAny.stroke(); 
        
        if (docAny.setLineDash) {
             docAny.setLineDash([], 0);
        } else if (docAny.setLineDashPattern) {
             docAny.setLineDashPattern([], 0);
        }
    };

    // Calculate Points
    const getPoints = (values: number[]) => {
        return values.map((val, i) => ({
            x: chartX + (i * stepX),
            y: chartBottomY - ((val / 100) * chartH)
        }));
    };

    const pointsMuni = getPoints(muniValues);
    const pointsSchool = getPoints(schoolValues);

    // Draw Municipal (Gray, Thin)
    drawSmoothPath(pointsMuni, [200, 200, 200], 1.0, false); 

    // Draw School (Blue or Orange)
    // Orange approx [242, 153, 74] (#f2994a)
    const schoolLineColor = criticalSum > muniCritical ? [242, 153, 74] : [65, 105, 225];
    drawSmoothPath(pointsSchool, schoolLineColor, 2.0, false);
    
    // Markers School
    doc.setFillColor(schoolLineColor[0], schoolLineColor[1], schoolLineColor[2]);
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(1);
    pointsSchool.forEach(p => {
        doc.circle(p.x, p.y, 2.5, 'FD');
    });

    // Labels X Axis - Anchored to bottom of block
    doc.setTextColor(80, 80, 80);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    labels.forEach((label, i) => {
        doc.text(label, chartX + (i * stepX), chartBottomY + 5, { align: 'center' });
    });

    // Legend
    const legendY = chartBottomY + 15;
    // Muni
    doc.setFillColor(200, 200, 200);
    doc.circle(chartX + 30, legendY, 2, 'F');
    doc.setTextColor(150, 150, 150);
    doc.text("Média Municipal", chartX + 35, legendY + 1);
    // School
    doc.setFillColor(schoolLineColor[0], schoolLineColor[1], schoolLineColor[2]);
    doc.circle(chartX + 100, legendY, 2, 'F');
    doc.setTextColor(schoolLineColor[0], schoolLineColor[1], schoolLineColor[2]);
    doc.text("Escola Atual", chartX + 105, legendY + 1);

    // --- BOTTOM BLOCK (FOOTER) ---
    // Fixed 15% zone. Starts at 252mm.
    const footerBottomY = pageH - 10; // 287mm

    doc.setDrawColor(200);
    doc.line(15, footerBottomY - 15, 195, footerBottomY - 15); // Separator line
    
    // Left: System Info
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text("Relatório Gerencial - ADE", 15, footerBottomY);
    
    // Right: Developed by
    doc.text("Desenvolvido por HCC 2026", 195, footerBottomY, { align: 'right' });

    // Logo hcc
    // Placeholder for "LOGO EMPRESA hcc.png"
    // Replace this string with the actual Base64 of the uploaded image
    const hccLogoBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAQAAAAAYLlVAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAAmJLR0QA/4ePzL8AAAAHdElNRQfmAgwXDjA1u/qRAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAB3RJTUUH4wMREw8y13j31QAAABl0RVh0Q29tbWVudABDcmVhdGVkIHdpdGggR0lNUFeBDhcAAAB/SURBVFjD7dCxDYAwDAXBp/uO/TfMQUJkSI4C6Z+6q/5Wd9Xf6q76W91Vf6u76m91V/2t7qq/1V31t7qr/lZ31d/qrvpb3VV/q7vqb3VX/a3uqr/VXfW3uqv+VnfV3+qu+lvdVX+ru+pvdVf9re6qv9Vd9be6q/5Wd9Xf6q76W90V1x0CgVz5jWMAAAAASUVORK5CYII="; 

    try {
        // Attempt to render image
        // Width approx 25mm, Height 10mm (Adjust aspect ratio to match actual image)
        doc.addImage(hccLogoBase64, 'PNG', 170, footerBottomY - 12, 25, 10);
    } catch (e) {
        // Fallback: Simulate the logo visually if image fails
        doc.setFontSize(16);
        doc.setFont("courier", "bold"); 
        doc.setTextColor(0, 0, 0); // Black
        
        const logoX = 185;
        const logoY = footerBottomY - 5;
        
        // Text "hcc"
        doc.text("hcc", 195, logoY, { align: 'right' });
        
        // Strikethrough line (Visual identity)
        doc.setDrawColor(0); // Black
        doc.setLineWidth(1.5);
        // Line through the text
        doc.line(182, logoY - 1.5, 196, logoY - 1.5);
    }

    // Save
    const safeName = selectedSchool.name.substring(0, 30).replace(/[^a-z0-9]/gi, '_');
    doc.save(`Relatorio_PIPA_${safeName}.pdf`);
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      alert("Ocorreu um erro ao gerar o relatório PDF. Verifique o console para mais detalhes.");
    }
  };

  // --- UI LOGIC FOR TRAFFIC LIGHT ---
  const criticalSum = selectedSchool.n1 + selectedSchool.n2;
  const isCriticalHigh = criticalSum > 15;
  const isExcellent = selectedSchool.fluent > 35;
  
  const muniCritical = MUNICIPAL_AVG.n1 + MUNICIPAL_AVG.n2;
  const muniFluent = MUNICIPAL_AVG.fluent;
  
  const compCritical = criticalSum > muniCritical ? "Maior" : "Menor";
  const compFluent = selectedSchool.fluent > muniFluent ? "Maior" : "Menor";

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* SELECTION AND MAIN CHART */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls & School Selector */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
              <School className="w-4 h-4" />
              Selecione a Escola
            </label>
            
            <div className="space-y-2">
              {/* SEARCH INPUT */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  className={`block w-full pl-10 pr-8 py-2 border rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 sm:text-sm transition duration-150 ease-in-out ${
                    searchTerm && filteredSchools.length === 0 
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                      : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                  }`}
                  placeholder="Buscar nome da escola (Tecle Enter)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* ERROR MESSAGE */}
              {searchTerm && filteredSchools.length === 0 && (
                <div className="flex items-center gap-1.5 text-xs text-red-600 animate-in fade-in slide-in-from-top-1">
                  <AlertTriangle className="w-3 h-3" />
                  <span>Escola não encontrada na rede.</span>
                </div>
              )}

              {/* DROPDOWN */}
              <div className="relative">
                <select
                  className="w-full bg-slate-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-3 pr-8 text-ellipsis"
                  value={selectedSchoolId}
                  onChange={(e) => handleSelectSchool(e.target.value)}
                >
                  {filteredSchools.length > 0 ? (
                    filteredSchools.map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name}
                      </option>
                    ))
                  ) : (
                    <option disabled>Nenhuma escola encontrada</option>
                  )}
                </select>
                <p className="text-xs text-right text-gray-400 mt-1">
                  {filteredSchools.length} {filteredSchools.length === 1 ? 'escola encontrada' : 'escolas encontradas'}
                </p>
              </div>
            </div>
          </div>

          {/* EXPORT BUTTON */}
          <button
            onClick={generateIndividualPDF}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
          >
            <FileText className="w-4 h-4" />
            Gerar Relatório Pedagógico Individual (PDF)
          </button>

          {/* TRAFFIC LIGHT ANALYSIS CARDS */}
          <div className="flex flex-col gap-4">
             {/* Critical Warning */}
             {criticalSum > 0 && (
                 <div className={`p-4 rounded-lg border-l-4 shadow-sm transition-all duration-500 ${isCriticalHigh ? 'bg-red-600 border-red-800 animate-pulse' : 'bg-red-50 border-red-500'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className={`text-sm font-bold ${isCriticalHigh ? 'text-white' : 'text-red-800'}`}>
                        {isCriticalHigh ? '⚠️ INTERVENÇÃO PEDAGÓGICA URGENTE' : 'Alerta de Níveis Críticos'}
                      </h4>
                      <AlertTriangle className={`w-5 h-5 ${isCriticalHigh ? 'text-white' : 'text-red-600'}`} />
                    </div>
                    <p className={`text-xs ${isCriticalHigh ? 'text-red-100' : 'text-gray-600'}`}>
                      {isCriticalHigh 
                        ? `ALTO ÍNDICE DE NÃO LEITORES (${criticalSum.toFixed(1)}%). Requer ação imediata.` 
                        : `Atenção: ${criticalSum.toFixed(1)}% dos alunos estão nos níveis N1 ou N2.`}
                    </p>
                 </div>
             )}

             {/* Excellence Highlight */}
             {isExcellent && (
                 <div className="p-4 rounded-lg border-l-4 shadow-sm bg-emerald-50 border-emerald-500">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-bold text-emerald-800">
                        ✅ DESEMPENHO POSITIVO
                      </h4>
                      <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    </div>
                    <p className="text-xs text-gray-600">
                      A escola supera a meta inicial de fluência leitora com {selectedSchool.fluent.toFixed(1)}% de alunos fluentes.
                    </p>
                 </div>
             )}
             
             {/* Comparative Analysis Text */}
             <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Análise Comparativa</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                   A escola possui um índice de alunos críticos <span className="font-bold">{compCritical}</span> que a média municipal ({muniCritical.toFixed(1)}% para N1+N2) e um índice de fluentes <span className="font-bold">{compFluent}</span> que a média da rede ({muniFluent.toFixed(1)}%).
                </p>
             </div>
          </div>
        </div>

        {/* COMPARATIVE CHART */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
          {/* HEADER WITH SELECTED SCHOOL HIGHLIGHT */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Comparativo de Desempenho</h3>
            
            {/* Selected School Badge */}
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start gap-3 mb-4">
              <div className="bg-blue-600 p-2 rounded-md shadow-sm">
                <School className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-0.5">Escola Selecionada</p>
                <h2 className="text-lg font-bold text-blue-900 leading-tight">{selectedSchool.name}</h2>
              </div>
            </div>

            <div className="flex justify-end items-center gap-4 text-xs mt-2">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-gray-400 rounded-full"></div> Média Municipal</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-blue-600 rounded-full border-2 border-white shadow-sm"></div> Escola Selecionada</div>
            </div>
          </div>

          <div className="flex-grow min-h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 20, right: 30, left: 10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{fill: '#6b7280', fontSize: 12}} axisLine={false} tickLine={false} dy={10} />
                <YAxis unit="%" tick={{fill: '#6b7280', fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(val: number) => [`${val.toFixed(1)}%`, '']}
                />
                {/* Municipal Average Line (Gray, Dashed or Solid thin) */}
                <Line type="monotone" dataKey="Municipal" stroke="#9ca3af" strokeWidth={2} dot={false} />
                {/* Selected School Line (Dynamic Color, Slim) */}
                <Line 
                  type="monotone" 
                  dataKey="Escola" 
                  stroke={criticalSum === 0 ? "#10b981" : "#2563eb"} 
                  strokeWidth={2} 
                  dot={false}
                  activeDot={{r: 6, strokeWidth: 0}}
                  style={{ filter: criticalSum === 0 ? 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.5))' : 'none' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* DETAILED SCHOOL TABLE */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Tabela Geral de Escolas</h3>
            <p className="text-sm text-gray-500">Clique nos cabeçalhos para ordenar</p>
          </div>
          <div className="bg-white px-3 py-1 rounded-full border border-gray-200 text-xs font-medium text-gray-500 flex items-center gap-2">
            <Trophy className="w-3 h-3 text-yellow-500" />
            Ordenado por: {sortKey === 'ifl' ? 'IFL (Índice de Fluência)' : sortKey}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-gray-100">
              <tr>
                <th 
                  className="px-4 py-3 cursor-pointer hover:bg-gray-200" 
                  onClick={() => handleSort('name')}
                >
                  Escola <ArrowUpDown className="w-3 h-3 inline ml-1" />
                </th>
                <th className="px-4 py-3 text-center">Previstos</th>
                <th className="px-4 py-3 text-center">Avaliados</th>
                <th 
                  className="px-4 py-3 text-center cursor-pointer hover:bg-gray-200"
                  onClick={() => handleSort('participation')}
                >
                  % Part. <ArrowUpDown className="w-3 h-3 inline ml-1" />
                </th>
                <th className="px-4 py-3 text-center bg-cyan-50">Pré-leitor (Total)</th>
                <th 
                  className="px-4 py-3 text-center bg-red-50 cursor-pointer hover:bg-red-100"
                  onClick={() => handleSort('n1n2')}
                >
                  Nível 1+2 <ArrowUpDown className="w-3 h-3 inline ml-1" />
                </th>
                <th className="px-4 py-3 text-center">Nível 3</th>
                <th className="px-4 py-3 text-center">Nível 4</th>
                <th className="px-4 py-3 text-center bg-blue-50">Iniciante</th>
                <th 
                  className="px-4 py-3 text-center bg-indigo-50 cursor-pointer hover:bg-indigo-100"
                  onClick={() => handleSort('fluent')}
                >
                  Fluente <ArrowUpDown className="w-3 h-3 inline ml-1" />
                </th>
                <th 
                  className="px-4 py-3 text-center bg-purple-50 cursor-pointer hover:bg-purple-100 font-bold"
                  onClick={() => handleSort('ifl')}
                >
                  IFL <ArrowUpDown className="w-3 h-3 inline ml-1" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sortedSchools.map((s) => {
                const ifl = calculateIFL(s);
                return (
                  <tr 
                    key={s.name} 
                    className={`hover:bg-gray-50 transition-colors cursor-pointer ${selectedSchoolId === s.name ? 'bg-blue-50 border-l-4 border-blue-500' : ''}`}
                    onClick={() => handleSelectSchool(s.name)}
                  >
                    <td className="px-4 py-3 font-medium text-gray-900 truncate max-w-[250px]" title={s.name}>
                      {s.name}
                    </td>
                    <td className="px-4 py-3 text-center text-gray-600">{s.predicted}</td>
                    <td className="px-4 py-3 text-center text-gray-600">{s.evaluated}</td>
                    <td className="px-4 py-3 text-center font-semibold text-gray-800">
                      {s.participation}%
                    </td>
                    <td className="px-4 py-3 text-center text-cyan-700 bg-cyan-50/30">{s.preReaderTotal.toFixed(1)}%</td>
                    <td className="px-4 py-3 text-center font-bold text-red-600 bg-red-50/30">
                      {(s.n1 + s.n2).toFixed(1)}%
                    </td>
                    <td className="px-4 py-3 text-center text-gray-500">{s.n3.toFixed(1)}%</td>
                    <td className="px-4 py-3 text-center text-gray-500">{s.n4.toFixed(1)}%</td>
                    <td className="px-4 py-3 text-center text-blue-700 bg-blue-50/30 font-medium">{s.beginner.toFixed(1)}%</td>
                    <td className="px-4 py-3 text-center text-indigo-700 bg-indigo-50/30 font-bold">{s.fluent.toFixed(1)}%</td>
                    <td className="px-4 py-3 text-center text-purple-700 bg-purple-50/30 font-extrabold">{ifl.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SchoolPerformance;
