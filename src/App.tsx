import React, { useState, useEffect, useRef } from 'react';
import { 
  Dumbbell, Calendar, CreditCard, User, TrendingUp, MessageSquare, 
  Bell, Check, X, ChevronRight, Play, RotateCcw, Award, Star, 
  Trash2, ShieldCheck, Sparkles, Send, BellRing, ArrowLeftRight,
  Lock, Phone, MapPin, LogOut, Video, ClipboardList, Utensils, 
  Droplet, Flame, Activity
} from 'lucide-react';
import { getDietSuggestions } from './diets';
// @ts-ignore
import resultCase1 from './assets/images/result_case1_1783556960041.jpg';
// @ts-ignore
import resultCase2 from './assets/images/result_case2_1783556973277.jpg';
// @ts-ignore
import resultCase3 from './assets/images/result_case3_1783556989707.jpg';

// Interfaces for State Management
interface Appointment {
  id: string;
  name: string;
  date: string;
  time: string;
  goal: string;
}

interface ProgressLog {
  id: string;
  date: string;
  weight: number;
  bodyFat: number;
  waist: number;
}

interface Message {
  id: string;
  sender: 'user' | 'trainer';
  text: string;
  timestamp: string;
}

interface Exercise {
  name: string;
  sets: number;
  reps: string;
  weight: number;
  completed: boolean;
}

interface InterviewData {
  age: string;
  trainedLast6Months: string;
  weeklyFrequency: string;
  mealsMorning: string;
  mealsAfternoon: string;
  mealsNight: string;
  waterLiters: string;
  weight: string;
  height: string;
  alcoholConsumption: string;
  fitnessGoal: string;
}

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'home' | 'booking' | 'plans' | 'vip' | 'progress' | 'chat' | 'interview'>('home');
  
  // User Profile / Membership State
  const [isVip, setIsVip] = useState<boolean>(() => {
    return localStorage.getItem('personal_trainer_is_vip') === 'true';
  });
  const [studentName, setStudentName] = useState<string>(() => {
    return localStorage.getItem('personal_trainer_student_name') || '';
  });

  // Authentication & Registration State
  const [currentUser, setCurrentUser] = useState<{ name: string; phone: string; city: string; uf: string } | null>(() => {
    const saved = localStorage.getItem('personal_trainer_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [registeredUsers, setRegisteredUsers] = useState<{ name: string; phone: string; city: string; uf: string }[]>(() => {
    const saved = localStorage.getItem('personal_trainer_registered_users');
    return saved ? JSON.parse(saved) : [];
  });

  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regCity, setRegCity] = useState('');
  const [regUf, setRegUf] = useState('SP');
  const [loginPhone, setLoginPhone] = useState('');
  const [authError, setAuthError] = useState('');

  // Interview/Anamnesis State
  const [interviewData, setInterviewData] = useState<InterviewData | null>(null);
  const [isEditingInterview, setIsEditingInterview] = useState(false);

  // Form states for the interview
  const [intAge, setIntAge] = useState('');
  const [intTrained, setIntTrained] = useState('sim');
  const [intFreq, setIntFreq] = useState('3');
  const [intMealsMorning, setIntMealsMorning] = useState('');
  const [intMealsAfternoon, setIntMealsAfternoon] = useState('');
  const [intMealsNight, setIntMealsNight] = useState('');
  const [intWater, setIntWater] = useState('');
  const [intWeight, setIntWeight] = useState('');
  const [intHeight, setIntHeight] = useState('');
  const [intAlcohol, setIntAlcohol] = useState('socialmente');
  const [intGoal, setIntGoal] = useState('hipertrofia');

  // Load interview data when currentUser changes
  useEffect(() => {
    if (currentUser) {
      const cleanPhone = currentUser.phone.replace(/\D/g, '');
      const saved = localStorage.getItem(`personal_trainer_interview_${cleanPhone}`);
      if (saved) {
        const parsed = JSON.parse(saved) as InterviewData;
        setInterviewData(parsed);
        // Pre-fill form fields
        setIntAge(parsed.age || '');
        setIntTrained(parsed.trainedLast6Months || 'sim');
        setIntFreq(parsed.weeklyFrequency || '3');
        setIntMealsMorning(parsed.mealsMorning || '');
        setIntMealsAfternoon(parsed.mealsAfternoon || '');
        setIntMealsNight(parsed.mealsNight || '');
        setIntWater(parsed.waterLiters || '');
        setIntWeight(parsed.weight || '');
        setIntHeight(parsed.height || '');
        setIntAlcohol(parsed.alcoholConsumption || 'socialmente');
        setIntGoal(parsed.fitnessGoal || 'hipertrofia');
        setIsEditingInterview(false);
      } else {
        setInterviewData(null);
        // Reset to default blank state
        setIntAge('');
        setIntTrained('sim');
        setIntFreq('3');
        setIntMealsMorning('');
        setIntMealsAfternoon('');
        setIntMealsNight('');
        setIntWater('');
        setIntWeight('');
        setIntHeight('');
        setIntAlcohol('socialmente');
        setIntGoal('hipertrofia');
        setIsEditingInterview(true);
      }
    } else {
      setInterviewData(null);
    }
  }, [currentUser]);

  // Exercise Video Demo State
  const [selectedVideoExercise, setSelectedVideoExercise] = useState<{ name: string; url: string } | null>(null);

  // Helper to resolve youtube embed URLs for exercises
  const getExerciseVideoUrl = (name: string) => {
    const cleanName = name.toLowerCase().trim();
    const mapping: { [key: string]: string } = {
      'supino reto': 'sqOw2Y6u9v4',
      'desenvolvimento com halteres': '3_M76v6VbZ4',
      'crucifixo': 'y-2vM598g7M',
      'tríceps corda': 'HjU6FpA4o3o',
      'elevação lateral': '8KOnv9_w7sc',
      'puxada aberta': 'G6G3b7N238Y',
      'remada curvada': '8W_Dox_1O5I',
      'rosca direta': 'G6YlM43V6uM',
      'rosca martelo': 'H0WzWcCOwUo',
      'encolhimento': 'L1Cq8Edf6eY',
      'agachamento livre': 'yI3m_Y_uE6A',
      'leg press': '8j4W7sO2v4M',
      'extensora': 'gq2xCO4L68I',
      'flexora': 'I7Hsc6bY7Wk',
      'abdominal': 'E6o5i8W97bA',
      'corrida': '8K949vAIsmE',
      'caminhada': '8v3fepgLzsc',
      'mobilidade': 'p7g8iGz8g48',
      'alongamento': 'p7g8iGz8g48'
    };

    let videoId = '';
    for (const key of Object.keys(mapping)) {
      if (cleanName.includes(key)) {
        videoId = mapping[key];
        break;
      }
    }

    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&rel=0`;
    }

    // Dynamic search fallback for custom generated exercises
    const query = `como fazer ${name} execucao correta`;
    return `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(query)}&autoplay=1&mute=1`;
  };

  // Handle auto-formatting phone input
  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
      // Formats as (XX) XXXXX-XXXX or (XX) XXXX-XXXX
      let formatted = numbers;
      if (numbers.length > 2) {
        formatted = `(${numbers.slice(0, 2)}) ` + numbers.slice(2);
      }
      if (numbers.length > 7) {
        formatted = `(${numbers.slice(0, 2)}) ` + numbers.slice(2, 7) + '-' + numbers.slice(7, 11);
      } else if (numbers.length > 6) {
        formatted = `(${numbers.slice(0, 2)}) ` + numbers.slice(2, 6) + '-' + numbers.slice(6);
      }
      return formatted;
    }
    return value;
  };

  // Booking System State
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('personal_trainer_appointments');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'Demonstração', date: 'Segunda-feira', time: '10:00', goal: 'Hipertrofia' }
    ];
  });
  const [bookingName, setBookingName] = useState('');
  const [bookingDate, setBookingDate] = useState('Segunda-feira');
  const [bookingTime, setBookingTime] = useState('08:00');
  const [bookingGoal, setBookingGoal] = useState('Hipertrofia');

  // Checkout Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: string; period: string } | null>(null);
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const [checkoutMethod, setCheckoutMethod] = useState<'card' | 'pix'>('card');

  // Before/After Slider state
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Training Hub State
  const [activeWorkoutTab, setActiveWorkoutTab] = useState<'A' | 'B' | 'C'>('A');
  const [workoutA, setWorkoutA] = useState<Exercise[]>([
    { name: 'Supino Reto com Barra', sets: 4, reps: '8-10', weight: 60, completed: false },
    { name: 'Desenvolvimento com Halteres', sets: 4, reps: '10', weight: 18, completed: false },
    { name: 'Crucifixo Inclinado', sets: 3, reps: '12', weight: 16, completed: false },
    { name: 'Tríceps Corda', sets: 4, reps: '12', weight: 25, completed: false },
    { name: 'Elevação Lateral', sets: 4, reps: '15', weight: 10, completed: false },
  ]);
  const [workoutB, setWorkoutB] = useState<Exercise[]>([
    { name: 'Puxada Aberta no Pulley', sets: 4, reps: '10', weight: 55, completed: false },
    { name: 'Remada Curvada com Barra', sets: 4, reps: '8-10', weight: 50, completed: false },
    { name: 'Rosca Direta com Barra W', sets: 3, reps: '12', weight: 24, completed: false },
    { name: 'Rosca Martelo com Halteres', sets: 3, reps: '12', weight: 14, completed: false },
    { name: 'Encolhimento de Ombros', sets: 4, reps: '12', weight: 26, completed: false },
  ]);
  const [workoutC, setWorkoutC] = useState<Exercise[]>([
    { name: 'Agachamento Livre', sets: 4, reps: '8-10', weight: 80, completed: false },
    { name: 'Leg Press 45º', sets: 4, reps: '10-12', weight: 160, completed: false },
    { name: 'Cadeira Extensora', sets: 3, reps: '15', weight: 45, completed: false },
    { name: 'Mesa Flexora', sets: 4, reps: '12', weight: 35, completed: false },
    { name: 'Abdominal Supra na Polia', sets: 4, reps: '20', weight: 30, completed: false },
  ]);

  // AI Custom Workout Generator State
  const [customGoal, setCustomGoal] = useState('Emagrecimento');
  const [customDuration, setCustomDuration] = useState('45 min');
  const [customLevel, setCustomLevel] = useState('Intermediário');
  const [generatedWorkout, setGeneratedWorkout] = useState<Exercise[] | null>(null);

  // Resting Timer State
  const [timerSeconds, setTimerSeconds] = useState(60);
  const [timerActive, setTimerActive] = useState(false);
  const [initialTimer, setInitialTimer] = useState(60);

  // Progress Tracker State
  const [progressLogs, setProgressLogs] = useState<ProgressLog[]>(() => {
    const saved = localStorage.getItem('personal_trainer_progress');
    return saved ? JSON.parse(saved) : [
      { id: '1', date: '01/06', weight: 82.5, bodyFat: 21.0, waist: 94 },
      { id: '2', date: '15/06', weight: 81.2, bodyFat: 20.1, waist: 92 },
      { id: '3', date: '01/07', weight: 79.8, bodyFat: 19.2, waist: 89 },
    ];
  });
  const [logWeight, setLogWeight] = useState('');
  const [logBF, setLogBF] = useState('');
  const [logWaist, setLogWaist] = useState('');

  // Chat Support State
  const [chatMessages, setChatMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('personal_trainer_chat');
    return saved ? JSON.parse(saved) : [
      { id: '1', sender: 'trainer', text: 'Fala campeão! Seja bem-vindo ao suporte direto. Como estão os treinos hoje? Pronto para amassar as metas?', timestamp: '10:00' }
    ];
  });
  const [chatInput, setChatInput] = useState('');
  const [isChatTyping, setIsChatTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Diet Suggestion Toggles
  const [activeDietOption, setActiveDietOption] = useState<1 | 2 | 3>(1);
  const [activeDietDay, setActiveDietDay] = useState<'seg' | 'ter' | 'qua' | 'qui' | 'sex' | 'sab' | 'dom'>('seg');
  const [activeResultCase, setActiveResultCase] = useState<1 | 2 | 3>(1);

  // Notification System State
  const [pushNotifications, setPushNotifications] = useState<{ id: string; text: string; time: string }[]>([]);
  const [showNotificationAlert, setShowNotificationAlert] = useState<string | null>(null);

  // Save states to LocalStorage
  useEffect(() => {
    localStorage.setItem('personal_trainer_is_vip', String(isVip));
  }, [isVip]);

  useEffect(() => {
    localStorage.setItem('personal_trainer_student_name', studentName);
  }, [studentName]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('personal_trainer_user', JSON.stringify(currentUser));
      setStudentName(currentUser.name);
    } else {
      localStorage.removeItem('personal_trainer_user');
      setStudentName('');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('personal_trainer_registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    localStorage.setItem('personal_trainer_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('personal_trainer_progress', JSON.stringify(progressLogs));
  }, [progressLogs]);

  useEffect(() => {
    localStorage.setItem('personal_trainer_chat', JSON.stringify(chatMessages));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Active rest timer countdown
  useEffect(() => {
    let interval: any = null;
    if (timerActive && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setTimerActive(false);
      triggerNotification('⏰ Hora de voltar! O descanso acabou. Mantenha a intensidade!');
    }
    return () => clearInterval(interval);
  }, [timerActive, timerSeconds]);

  // Auto notification simulation
  useEffect(() => {
    const notificationTimer = setTimeout(() => {
      triggerNotification('💪 Não pule o treino de hoje! A consistência constrói o resultado.');
    }, 15000);

    return () => clearTimeout(notificationTimer);
  }, []);

  // Auth Handlers
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!regName.trim() || !regPhone.trim() || !regCity.trim() || !regUf.trim()) {
      setAuthError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const cleanPhone = regPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setAuthError('Por favor, insira um telefone válido com DDD.');
      return;
    }

    // Check if phone number is already registered
    const exists = registeredUsers.some(u => u.phone.replace(/\D/g, '') === cleanPhone);
    if (exists) {
      setAuthError('Este número de telefone já está cadastrado. Tente fazer login!');
      return;
    }

    const newUser = {
      name: regName.trim(),
      phone: regPhone,
      city: regCity.trim(),
      uf: regUf
    };

    setRegisteredUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    triggerNotification(`👋 Seja muito bem-vindo, ${newUser.name}! Seu cadastro foi concluído com sucesso.`);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!loginPhone.trim()) {
      setAuthError('Por favor, insira o seu número de telefone.');
      return;
    }

    const cleanPhone = loginPhone.replace(/\D/g, '');
    const foundUser = registeredUsers.find(u => u.phone.replace(/\D/g, '') === cleanPhone);

    if (foundUser) {
      setCurrentUser(foundUser);
      triggerNotification(`💪 Olá novamente, ${foundUser.name}! Bom te ver de volta.`);
    } else {
      setAuthError('Telefone não cadastrado. Verifique o número ou crie um novo cadastro abaixo!');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('home');
    triggerNotification('🚪 Você saiu da sua conta.');
  };

  const handleSaveInterview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    if (!intAge || !intWater || !intWeight || !intHeight) {
      triggerNotification('⚠️ Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const newData: InterviewData = {
      age: intAge,
      trainedLast6Months: intTrained,
      weeklyFrequency: intTrained === 'sim' ? intFreq : '0',
      mealsMorning: intMealsMorning.trim(),
      mealsAfternoon: intMealsAfternoon.trim(),
      mealsNight: intMealsNight.trim(),
      waterLiters: intWater,
      weight: intWeight,
      height: intHeight,
      alcoholConsumption: intAlcohol,
      fitnessGoal: intGoal,
    };

    const cleanPhone = currentUser.phone.replace(/\D/g, '');
    localStorage.setItem(`personal_trainer_interview_${cleanPhone}`, JSON.stringify(newData));
    setInterviewData(newData);
    setIsEditingInterview(false);
    triggerNotification('📋 Entrevista e hábitos de nutrição salvos! Suas dicas estão prontas.');
  };

  // Before After slider handler
  const handleSliderMove = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) { // Left button pressed
      handleSliderMove(e.clientX);
    }
  };

  // Helper to trigger push notifications
  const triggerNotification = (text: string) => {
    const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const newNotif = { id: Date.now().toString(), text, time };
    setPushNotifications((prev) => [newNotif, ...prev]);
    setShowNotificationAlert(text);
    setTimeout(() => {
      setShowNotificationAlert(null);
    }, 5000);
  };

  // Handle Booking form submit
  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim()) return;
    
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      name: bookingName,
      date: bookingDate,
      time: bookingTime,
      goal: bookingGoal
    };

    setAppointments((prev) => [...prev, newAppointment]);
    setStudentName(bookingName);
    setBookingName('');
    triggerNotification(`📅 Agendamento confirmado para ${bookingDate} às ${bookingTime}! O Time Maromba te aguarda.`);
  };

  const cancelAppointment = (id: string) => {
    setAppointments((prev) => prev.filter(app => app.id !== id));
    triggerNotification('❌ Agendamento cancelado com sucesso.');
  };

  // Handle Checkout submission
  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPaying(true);

    setTimeout(() => {
      setIsPaying(false);
      setIsVip(true);
      setIsCheckoutOpen(false);
      triggerNotification('🎉 Parabéns! Assinatura ativada. Você agora é um Membro VIP e tem acesso total aos treinos e ao chat!');
      setActiveTab('vip');
    }, 2000);
  };

  // AI workout generator
  const handleGenerateWorkout = () => {
    let exerciseTemplates: Exercise[] = [];
    if (customGoal === 'Emagrecimento') {
      exerciseTemplates = [
        { name: 'Agachamento Goblet', sets: 4, reps: '15', weight: 14, completed: false },
        { name: 'Flexão de Braço (Modificada se necessário)', sets: 3, reps: 'Máximo', weight: 0, completed: false },
        { name: 'Remada Serrote com Halter', sets: 3, reps: '15', weight: 12, completed: false },
        { name: 'Passada (Afundo) Alternada', sets: 3, reps: '20 passos', weight: 10, completed: false },
        { name: 'Polichinelos (Intervalado)', sets: 4, reps: '45 seg', weight: 0, completed: false },
      ];
    } else if (customGoal === 'Hipertrofia') {
      exerciseTemplates = [
        { name: 'Agachamento Búlgaro', sets: 4, reps: '10 cada perna', weight: 16, completed: false },
        { name: 'Supino Inclinado com Halteres', sets: 4, reps: '10', weight: 22, completed: false },
        { name: 'Puxada Supinada no Pulley', sets: 4, reps: '10', weight: 50, completed: false },
        { name: 'Tríceps Testa com Barra EZ', sets: 3, reps: '12', weight: 20, completed: false },
        { name: 'Rosca Scott com Barra EZ', sets: 3, reps: '12', weight: 18, completed: false },
      ];
    } else { // Resistência / Funcional
      exerciseTemplates = [
        { name: 'Burpees explosivos', sets: 4, reps: '12', weight: 0, completed: false },
        { name: 'Prancha Abdominal Dinâmica', sets: 4, reps: '1 min', weight: 0, completed: false },
        { name: 'Abdominal Remador', sets: 4, reps: '25', weight: 0, completed: false },
        { name: 'Elevação de Quadril Unilateral', sets: 3, reps: '15 cada perna', weight: 0, completed: false },
        { name: 'Kettlebell Swing', sets: 4, reps: '20', weight: 16, completed: false },
      ];
    }

    setGeneratedWorkout(exerciseTemplates);
    triggerNotification('✨ Ficha de treino personalizada gerada pela IA de acordo com suas metas!');
  };

  // Add Progress Metric Log
  const handleAddProgress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logWeight || !logBF) return;

    const newLog: ProgressLog = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      weight: parseFloat(logWeight),
      bodyFat: parseFloat(logBF),
      waist: logWaist ? parseFloat(logWaist) : 0
    };

    setProgressLogs((prev) => [...prev, newLog]);
    setLogWeight('');
    setLogBF('');
    setLogWaist('');

    const lastLog = progressLogs[progressLogs.length - 1];
    if (lastLog) {
      const weightDiff = lastLog.weight - newLog.weight;
      if (weightDiff > 0) {
        triggerNotification(`📉 Ótima evolução! Você eliminou ${weightDiff.toFixed(1)}kg desde o último registro. Continue assim!`);
      } else {
        triggerNotification('🔥 Novo registro adicionado! A constância é a chave para a mudança de longo prazo.');
      }
    }
  };

  // Send message to Gemini or simulation fallback
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: chatInput,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMsg]);
    const currentInput = chatInput;
    setChatInput('');
    setIsChatTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput })
      });

      if (!response.ok) throw new Error('Falha na resposta do servidor.');
      
      const data = await response.json();
      
      const trainerMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'trainer',
        text: data.text,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages((prev) => [...prev, trainerMsg]);
    } catch (err) {
      // Fallback response simulating trainer Leo Silva if server is not fully up
      setTimeout(() => {
        let reply = 'Bora pra cima! Mantenha a postura e foco absoluto. O sucesso não vem por acaso, vem do treino duro todos os dias!';
        if (currentInput.toLowerCase().includes('dor') || currentInput.toLowerCase().includes('machucou')) {
          reply = 'Se houver dor articular ou desconforto agudo, interrompa o exercício imediatamente! A postura está correta? Vamos adaptar esse movimento para sua segurança. Me fale onde dói!';
        } else if (currentInput.toLowerCase().includes('dieta') || currentInput.toLowerCase().includes('comer') || currentInput.toLowerCase().includes('pré-treino')) {
          reply = 'Alimentação é 70% do resultado! Para o pré-treino, foque em carboidratos complexos (como aveia ou batata doce) para energia e uma fonte limpa de proteína. Lembre-se de consultar um nutricionista esportivo!';
        } else if (currentInput.toLowerCase().includes('peso') || currentInput.toLowerCase().includes('carga')) {
          reply = 'A carga deve ser desafiadora, mas nunca deve destruir sua técnica de execução! Se conseguir fazer mais de 12 repetições com facilidade, aumente um pouco o peso de forma progressiva.';
        }
        
        const trainerMsg: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'trainer',
          text: reply,
          timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
        };
        setChatMessages((prev) => [...prev, trainerMsg]);
      }, 1500);
    } finally {
      setIsChatTyping(false);
    }
  };

  // Workout weight adjustments
  const adjustWeight = (tab: 'A' | 'B' | 'C', index: number, increment: number) => {
    const update = (prev: Exercise[]) => {
      const copy = [...prev];
      copy[index].weight = Math.max(0, copy[index].weight + increment);
      return copy;
    };
    if (tab === 'A') setWorkoutA(update);
    else if (tab === 'B') setWorkoutB(update);
    else setWorkoutC(update);
  };

  const toggleExercise = (tab: 'A' | 'B' | 'C', index: number) => {
    const update = (prev: Exercise[]) => {
      const copy = [...prev];
      copy[index].completed = !copy[index].completed;
      return copy;
    };
    if (tab === 'A') setWorkoutA(update);
    else if (tab === 'B') setWorkoutB(update);
    else setWorkoutC(update);
  };

  // Calculation for progress chart coordinates
  const minWeight = progressLogs.length ? Math.min(...progressLogs.map(l => l.weight)) - 2 : 50;
  const maxWeight = progressLogs.length ? Math.max(...progressLogs.map(l => l.weight)) + 2 : 100;
  const weightRange = maxWeight - minWeight || 1;

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans selection:bg-lime-400 selection:text-slate-900">
        {/* Left Side: High-impact motivational panel */}
        <div className="md:w-1/2 bg-slate-900 flex flex-col justify-between p-8 md:p-16 relative overflow-hidden border-b md:border-b-0 md:border-r border-slate-800">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(163,230,53,0.08),rgba(255,255,255,0))]"></div>
          
          {/* Logo brand */}
          <div className="flex items-center gap-3 z-10">
            <div className="bg-lime-400 text-slate-950 p-2.5 rounded-xl font-black flex items-center justify-center shadow-lg shadow-lime-400/20">
              <Dumbbell className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-wider text-white">TIME MAROMBA</h1>
              <p className="text-xs tracking-widest text-lime-400 font-bold">DE ALTO RENDIMENTO</p>
            </div>
          </div>

          {/* Core motivational content */}
          <div className="my-12 md:my-auto space-y-6 z-10 max-w-lg">
            <span className="text-xs bg-lime-400/10 text-lime-400 px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-lime-400/20">
              Acesso Exclusivo à Plataforma
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none text-white uppercase">
              SEU CORPO É O SEU <br/>
              <span className="text-lime-400">MAIOR ATIVO</span>.
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Crie seu cadastro gratuito para acessar fichas de treinamento inteligentes, acompanhar sua evolução física através de gráficos de bioimpedância e falar diretamente com o treinador.
            </p>
            
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="bg-lime-400/10 p-1.5 rounded-lg text-lime-400 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase">Treinos Personalizados Inteligentes</h4>
                  <p className="text-xs text-slate-500">Planos customizados de acordo com suas metas de hipertrofia ou emagrecimento.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-lime-400/10 p-1.5 rounded-lg text-lime-400 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase">Gráfico de Evolução de Cargas</h4>
                  <p className="text-xs text-slate-500">Visualize seu percentual de gordura e peso despencarem através de nossa calculadora de progresso.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer of split panel */}
          <div className="z-10 text-xs text-slate-550 font-medium">
            <p>© 2026 Time Maromba Assessoria Esportiva Premium. Todos os direitos reservados.</p>
          </div>
        </div>

        {/* Right Side: Authentication forms */}
        <div className="md:w-1/2 flex flex-col justify-center items-center p-6 md:p-16 bg-slate-950">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center md:text-left space-y-2">
              <h3 className="text-2xl font-black text-white uppercase tracking-wider">
                {authMode === 'register' ? 'Criar Nova Conta' : 'Acessar Conta'}
              </h3>
              <p className="text-slate-400 text-sm">
                {authMode === 'register' 
                  ? 'Preencha os dados abaixo para iniciar sua transformação gratuita.' 
                  : 'Insira seu número de telefone para entrar na sua conta cadastrada.'}
              </p>
            </div>

            {/* Error banner */}
            {authError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0"></span>
                <span>{authError}</span>
              </div>
            )}

            {/* Forms */}
            {authMode === 'register' ? (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-bold flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-lime-400" /> Nome Completo
                  </label>
                  <input 
                    type="text" 
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Ex: Carlos Eduardo de Souza"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-bold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-lime-400" /> Telefone para Contato (WhatsApp)
                  </label>
                  <input 
                    type="tel" 
                    value={regPhone}
                    onChange={(e) => setRegPhone(formatPhone(e.target.value))}
                    placeholder="(11) 99999-9999"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-lime-400" /> Cidade
                    </label>
                    <input 
                      type="text" 
                      value={regCity}
                      onChange={(e) => setRegCity(e.target.value)}
                      placeholder="Ex: São Paulo"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold flex items-center gap-1.5">
                      UF
                    </label>
                    <select 
                      value={regUf}
                      onChange={(e) => setRegUf(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                    >
                      {['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'].map((state) => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-lime-400 hover:bg-lime-350 text-slate-950 py-3 rounded-xl font-black text-sm tracking-wide transition-colors shadow-lg shadow-lime-400/10 cursor-pointer"
                >
                  Finalizar Cadastro e Entrar
                </button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-bold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-lime-400" /> Telefone Cadastrado
                  </label>
                  <input 
                    type="tel" 
                    value={loginPhone}
                    onChange={(e) => setLoginPhone(formatPhone(e.target.value))}
                    placeholder="(11) 99999-9999"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                    required
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-lime-400 hover:bg-lime-350 text-slate-950 py-3 rounded-xl font-black text-sm tracking-wide transition-colors shadow-lg shadow-lime-400/10 cursor-pointer"
                >
                  Confirmar Telefone e Entrar
                </button>
              </form>
            )}

            {/* Toggler */}
            <div className="pt-4 border-t border-slate-900 text-center text-xs text-slate-400 font-medium">
              {authMode === 'register' ? (
                <p>
                  Já possui um cadastro ativo?{' '}
                  <button 
                    type="button" 
                    onClick={() => { setAuthMode('login'); setAuthError(''); }}
                    className="text-lime-400 hover:underline font-bold"
                  >
                    Acesse sua conta
                  </button>
                </p>
              ) : (
                <p>
                  Ainda não tem cadastro?{' '}
                  <button 
                    type="button" 
                    onClick={() => { setAuthMode('register'); setAuthError(''); }}
                    className="text-lime-400 hover:underline font-bold"
                  >
                    Cadastre-se grátis agora
                  </button>
                </p>
              )}
            </div>

            {/* Quick Helper for test environment */}
            <div className="p-3 bg-slate-900/40 border border-slate-900 rounded-xl text-center">
              <p className="text-[10px] text-slate-500 leading-relaxed">
                💡 <strong>Dica de Teste:</strong> Ao se cadastrar, seu perfil será salvo no navegador. Se você se deslogar, poderá entrar novamente digitando o mesmo telefone!
              </p>
            </div>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-lime-400 selection:text-slate-900">
      
      {/* Push Notification Header Alert */}
      {showNotificationAlert && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border-l-4 border-lime-400 text-slate-100 px-4 py-3 rounded-xl shadow-2xl flex items-start gap-3 w-11/12 max-w-md animate-bounce">
          <BellRing className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-xs text-lime-400">NOTIFICAÇÃO PUSH</p>
            <p className="text-sm">{showNotificationAlert}</p>
          </div>
          <button onClick={() => setShowNotificationAlert(null)} className="ml-auto text-slate-400 hover:text-slate-100">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Header navigation */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 px-4 py-3 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="bg-lime-400 text-slate-950 p-2 rounded-xl font-black flex items-center justify-center">
              <Dumbbell className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-wider text-white">TIME MAROMBA</h1>
              <p className="text-xs tracking-widest text-lime-400 font-bold">DE ALTO RENDIMENTO</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3">
            {currentUser && (
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-white leading-tight">{currentUser.name}</p>
                <p className="text-[10px] text-slate-400 font-semibold">{currentUser.city} - {currentUser.uf}</p>
              </div>
            )}

            <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all duration-300 ${
              isVip ? 'bg-lime-400/20 text-lime-400 border border-lime-400/30' : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}>
              {isVip ? <ShieldCheck className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              {isVip ? 'MEMBRO VIP' : 'VISITANTE'}
            </span>
            {!isVip && (
              <button 
                onClick={() => { setSelectedPlan({ name: 'Plano Anual Elite', price: '89,90', period: 'mês' }); setIsCheckoutOpen(true); }}
                className="bg-lime-400 hover:bg-lime-350 text-slate-950 px-3 py-1.5 rounded-lg text-xs font-black transition-colors flex items-center gap-1 shadow-lg shadow-lime-400/10"
              >
                <Sparkles className="w-3 h-3" />
                QUERO SER VIP
              </button>
            )}

            {currentUser && (
              <button
                onClick={handleLogout}
                title="Sair da Conta"
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-red-400 hover:border-red-500/20 transition-all flex items-center justify-center cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Sub-navigation categories */}
      <nav className="bg-slate-900 border-b border-slate-850 overflow-x-auto whitespace-nowrap scrollbar-none px-4 py-1 flex justify-start md:justify-center">
        <div className="flex space-x-1 md:space-x-2 py-1.5">
          {[
            { id: 'home', label: 'Início', icon: Award },
            { id: 'interview', label: 'Entrevista & Nutrição', icon: ClipboardList },
            { id: 'booking', label: 'Agendamento', icon: Calendar },
            { id: 'plans', label: 'Planos & Checkout', icon: CreditCard },
            { id: 'vip', label: 'Treinos VIP', icon: Dumbbell, lock: !isVip },
            { id: 'progress', label: 'Evolução', icon: TrendingUp }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id as any)}
                className={`px-3 py-1.5 md:px-4 rounded-lg text-xs font-bold transition-all duration-200 flex items-center gap-2 border relative ${
                  active 
                    ? 'bg-lime-400 text-slate-950 border-lime-400' 
                    : 'bg-slate-950 text-slate-300 border-slate-850 hover:border-slate-700 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.lock && (
                  <span className="text-[9px] bg-slate-800 text-slate-400 px-1 py-0.2 rounded font-mono">LOCK</span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Dashboard body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        
        {/* TAB 1: HOME LANDING PAGE */}
        {activeTab === 'home' && (
          <div className="space-y-12 animate-fadeIn">
            
            {/* Slogan Hero Banner */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border border-slate-850 p-6 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="absolute top-0 right-0 w-80 h-80 bg-lime-400/5 rounded-full filter blur-3xl -z-10"></div>
              <div className="space-y-4 max-w-xl text-center md:text-left">
                <span className="text-xs bg-lime-400/10 text-lime-400 px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-lime-400/20">
                  Assessoria Esportiva Premium
                </span>
                <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-none text-white uppercase">
                  CONSTRUA SUA <span className="text-lime-400">MELHOR VERSÃO</span> COM QUEM ENTENDE.
                </h2>
                <p className="text-slate-400 text-sm md:text-base">
                  Mais de 10 anos lapidando físicos de alta performance. Musculação baseada em ciência, biomecânica e acompanhamento diário sem desculpas.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center md:justify-start">
                  <button 
                    onClick={() => setActiveTab('booking')}
                    className="bg-lime-400 hover:bg-lime-350 text-slate-950 px-6 py-3 rounded-xl text-sm font-black transition-all transform hover:scale-[1.02] shadow-lg shadow-lime-400/10"
                  >
                    Agendar Treino Experimental
                  </button>
                  <button 
                    onClick={() => setActiveTab('plans')}
                    className="bg-slate-900 border border-slate-800 hover:border-slate-700 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all"
                  >
                    Ver Planos de Assinatura
                  </button>
                </div>
              </div>
              <div className="relative w-full max-w-xs aspect-square bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center p-4">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
                <div className="text-center space-y-2 z-10">
                  <p className="text-5xl font-black text-lime-400">10+</p>
                  <p className="text-xs font-bold tracking-widest uppercase text-slate-300">Anos de Experiência</p>
                  <div className="flex justify-center text-lime-400 gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">98.7% dos alunos relatam transformações profundas</p>
                </div>
              </div>
            </section>

            {/* Specialties & Experience */}
            <section className="space-y-6">
              <h3 className="text-xl font-bold uppercase text-white tracking-wide border-b border-slate-900 pb-2">
                Minhas Especialidades
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Hipertrofia & Força', desc: 'Protocolos de sobrecarga progressiva focados em ganho de massa magra de forma sólida, segura e consistente.', icon: Dumbbell },
                  { title: 'Emagrecimento Rápido', desc: 'Treinos de alta taxa metabólica aliados a estratégias eficientes de gasto calórico diário.', icon: TrendingUp },
                  { title: 'Reabilitação & Postura', desc: 'Fortalecimento de core e correção de desvios posturais para eliminar dores crônicas na lombar, joelhos ou ombros.', icon: ShieldCheck }
                ].map((spec, i) => {
                  const Icon = spec.icon;
                  return (
                    <div key={i} className="bg-slate-900 border border-slate-850 p-6 rounded-2xl hover:border-slate-700 transition-colors">
                      <div className="bg-lime-400/10 p-3 rounded-xl w-fit text-lime-400 mb-4">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">{spec.title}</h4>
                      <p className="text-slate-400 text-xs leading-relaxed">{spec.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Real Results (Before & After) Gallery */}
            <section className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
                <div>
                  <span className="text-[10px] font-black tracking-widest text-lime-400 uppercase bg-lime-400/10 px-3 py-1 rounded-full">
                    Casos de Sucesso Reais
                  </span>
                  <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-wide mt-2">
                    Resultados Reais (Antes & Depois)
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Conheça a transformação física e de estilo de vida de alunas reais do programa
                  </p>
                </div>

                {/* Case Selector Buttons */}
                <div className="flex flex-wrap gap-2">
                  {([
                    { num: 1, label: 'Caso 1: Patrícia', tag: 'Hipertrofia' },
                    { num: 2, label: 'Caso 2: Camila', tag: 'Pós-Parto (Mãe de 2)' },
                    { num: 3, label: 'Caso 3: Marina', tag: 'Longo Prazo' }
                  ] as const).map((c) => {
                    const isSelected = activeResultCase === c.num;
                    return (
                      <button
                        key={c.num}
                        onClick={() => setActiveResultCase(c.num)}
                        className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer flex flex-col items-start gap-0.5 text-left ${
                          isSelected
                            ? 'bg-lime-400 text-slate-950 border-lime-400 font-black shadow-lg shadow-lime-400/20'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                        }`}
                      >
                        <span className="text-[11px] uppercase tracking-wider">{c.label}</span>
                        <span className={`text-[9px] ${isSelected ? 'text-slate-800' : 'text-slate-500'} font-medium`}>
                          {c.tag}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Case Showcase */}
              {(() => {
                const currentData = {
                  1: {
                    name: "Patrícia Azevedo",
                    age: "27 anos",
                    goal: "Hipertrofia & Definição Extrema",
                    duration: "4 Meses de Programa",
                    stats: [
                      { label: "Massa Muscular", val: "+4.2 kg de Massa Magra" },
                      { label: "Gordura Corporal", val: "-9.5% (de 24% para 14.5%)" },
                      { label: "Força nos Treinos", val: "+80% de evolução de carga" }
                    ],
                    details: [
                      "Treino de musculação de alta intensidade com progressão de cargas.",
                      "Ajuste fino no aporte proteico diário para 2.0g/kg de peso corporal.",
                      "Constância no descanso e hidratação monitorados por aplicativo."
                    ],
                    quote: "Eu sempre fui magra, mas sem definição nenhuma. O Léo ajustou meus treinos de força e a consistência me deu o físico dos meus sonhos. O abdômen trincado veio em 16 semanas!",
                    image: resultCase1
                  },
                  2: {
                    name: "Camila Rocha",
                    age: "32 anos",
                    goal: "Definição Abdominal Pós-Parto (Mãe de 2)",
                    duration: "6 Meses de Programa",
                    stats: [
                      { label: "Peso Eliminado", val: "-8.5 kg de gordura corporal" },
                      { label: "Gordura Abdominal", val: "Redução drástica (reconstrução da diástase)" },
                      { label: "Fortalecimento", val: "Fim das dores lombares e fortalecimento do Core" }
                    ],
                    details: [
                      "Foco em treinos metabólicos combinados com exercícios específicos de LPF (Low Pressure Fitness).",
                      "Reeducação alimentar focada em saciedade e densidade de nutrientes.",
                      "Acompanhamento direto para adaptar a intensidade pós-gestação."
                    ],
                    quote: "Depois da minha segunda gestação achei que não teria mais meu abdômen de volta. Com o suporte e treino direcionado do Léo, estou na minha melhor forma histórica, mãe de dois e com tanquinho!",
                    image: resultCase2
                  },
                  3: {
                    name: "Marina Fontes",
                    age: "35 anos",
                    goal: "Evolução e Reconstrução Corporal",
                    duration: "Transformação Consolidada",
                    stats: [
                      { label: "Densidade Muscular", val: "Aumento sólido com excelente tônus" },
                      { label: "Membros Inferiores", val: "Glúteos e coxas altamente esculpidos" },
                      { label: "Estilo de Vida", val: "Hábitos 100% integrados à rotina profissional" }
                    ],
                    details: [
                      "Periodização anual dividida entre fases de ganho de força e definição estética.",
                      "Prioridade total em amplitude máxima e técnica perfeita de execução.",
                      "Constância absoluta ao longo de anos com acompanhamento contínuo."
                    ],
                    quote: "Essa comparação mostra o valor do trabalho contínuo e bem direcionado. De um corpo magro comum em 2008 para um físico denso, forte e com tônus em 2017. O Léo é o mentor perfeito para quem busca resultados duradouros.",
                    image: resultCase3
                  }
                }[activeResultCase] || {
                  name: "Patrícia Azevedo",
                  age: "27 anos",
                  goal: "Hipertrofia & Definição Extrema",
                  duration: "4 Meses de Programa",
                  stats: [
                    { label: "Massa Muscular", val: "+4.2 kg de Massa Magra" },
                    { label: "Gordura Corporal", val: "-9.5% (de 24% para 14.5%)" },
                    { label: "Força nos Treinos", val: "+80% de evolução de carga" }
                  ],
                  details: [
                    "Treino de musculação de alta intensidade com progressão de cargas.",
                    "Ajuste fino no aporte proteico diário para 2.0g/kg de peso corporal.",
                    "Constância no descanso e hidratação monitorados por aplicativo."
                  ],
                  quote: "Eu sempre fui magra, mas sem definição nenhuma. O Léo ajustou meus treinos de força e a consistência me deu o físico dos meus sonhos. O abdômen trincado veio em 16 semanas!",
                  image: resultCase1
                };

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch animate-fadeIn">
                    
                    {/* Visual Comparison Card (Left) */}
                    <div className="lg:col-span-6 bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden relative flex flex-col justify-between">
                      {/* Before / After labels floating banner */}
                      <div className="absolute top-4 inset-x-4 flex justify-between z-10">
                        <span className="bg-slate-900/90 text-red-400 backdrop-blur-md px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border border-red-500/15">
                          ◀ Antes
                        </span>
                        <span className="bg-lime-400 text-slate-950 px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider shadow shadow-lime-400/20">
                          Depois ▶
                        </span>
                      </div>

                      {/* Side by side image */}
                      <div className="relative w-full h-[400px] md:h-[480px] bg-slate-900 flex items-center justify-center overflow-hidden">
                        <img 
                          src={currentData.image} 
                          alt={`Antes e Depois - ${currentData.name}`} 
                          className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        {/* Interactive overlay instructions */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur-md border border-slate-800/80 px-4 py-1.5 rounded-full text-[10px] text-slate-300 font-bold flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-ping" />
                          Foto Real de Aluna Autorizada
                        </div>
                      </div>
                    </div>

                    {/* Transformation Details & Testimonial (Right) */}
                    <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                      
                      {/* Header and Stats */}
                      <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-5">
                        <div className="border-b border-slate-800 pb-4">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] bg-lime-400/10 text-lime-400 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                              {currentData.duration}
                            </span>
                          </div>
                          <h4 className="text-xl font-black text-white mt-1.5 flex items-center gap-2">
                            {currentData.name} <span className="text-xs text-slate-500 font-medium">({currentData.age})</span>
                          </h4>
                          <p className="text-xs text-lime-400 font-bold uppercase tracking-wider mt-0.5">
                            Foco: {currentData.goal}
                          </p>
                        </div>

                        {/* Transformation Metrics */}
                        <div className="space-y-3">
                          <h5 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                            <TrendingUp className="w-4 h-4 text-lime-400" /> Resultados Conquistados
                          </h5>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {currentData.stats.map((stat, idx) => (
                              <div key={idx} className="bg-slate-950 border border-slate-850/60 p-3.5 rounded-xl space-y-1">
                                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">
                                  {stat.label}
                                </span>
                                <span className="text-xs font-black text-white leading-tight block">
                                  {stat.val}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Methodology Details */}
                        <div className="space-y-3 pt-2">
                          <h5 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                            <Award className="w-4 h-4 text-lime-400" /> O Caminho Para o Resultado
                          </h5>
                          <ul className="space-y-2">
                            {currentData.details.map((detail, idx) => (
                              <li key={idx} className="text-xs text-slate-300 flex items-start gap-2.5 leading-relaxed">
                                <span className="text-lime-400 font-bold bg-lime-400/10 w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                                  {idx + 1}
                                </span>
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Testimonial Quote */}
                      <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl relative flex flex-col justify-between h-full">
                        <div className="flex items-center gap-1 text-amber-400 mb-3">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <p className="text-sm text-slate-200 italic leading-relaxed mb-4 relative z-10">
                          "{currentData.quote}"
                        </p>
                        <div className="border-t border-slate-850 pt-3 flex items-center justify-between">
                          <div>
                            <span className="font-bold text-white text-xs block">{currentData.name}</span>
                            <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">
                              Aluna Verificada • 100% Satisfeita
                            </span>
                          </div>
                          <div className="bg-lime-400/5 border border-lime-400/15 text-lime-400 font-mono text-[9px] font-bold uppercase px-3 py-1 rounded-lg">
                            Caso de Sucesso #0{activeResultCase}
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>
                );
              })()}
            </section>

          </div>
        )}

        {/* TAB 1.5: ENTREVISTA & NUTRIÇÃO */}
        {activeTab === 'interview' && (
          <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-black text-white uppercase tracking-wider">Entrevista & Nutrição</h3>
              <p className="text-slate-400 text-sm">
                Preencha seus hábitos e dados físicos para calcular as recomendações de nutrição, hidratação e gasto energético ideal.
              </p>
            </div>

            {(!interviewData || isEditingInterview) ? (
              <form onSubmit={handleSaveInterview} className="bg-slate-900 border border-slate-850 rounded-2xl p-6 md:p-8 space-y-8">
                {/* Form Section: Informações Físicas Básicas */}
                <div className="space-y-4">
                  <h4 className="text-sm font-black text-lime-400 uppercase tracking-widest border-b border-slate-800 pb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" /> 1. Informações Físicas & Objetivo
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold">Idade (Anos)</label>
                      <input
                        type="number"
                        value={intAge}
                        onChange={(e) => setIntAge(e.target.value)}
                        placeholder="Ex: 28"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-700 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold">Peso Atual (kg)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={intWeight}
                        onChange={(e) => setIntWeight(e.target.value)}
                        placeholder="Ex: 78.5"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-700 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold">Altura (cm)</label>
                      <input
                        type="number"
                        value={intHeight}
                        onChange={(e) => setIntHeight(e.target.value)}
                        placeholder="Ex: 175"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-700 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold">Objetivo Principal</label>
                      <select
                        value={intGoal}
                        onChange={(e) => setIntGoal(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                      >
                        <option value="hipertrofia">Hipertrofia (Ganho de Massa)</option>
                        <option value="emagrecimento">Emagrecimento (Perda de Gordura)</option>
                        <option value="saude">Saúde / Condicionamento Geral</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Form Section: Histórico de Treino e Hábitos */}
                <div className="space-y-4">
                  <h4 className="text-sm font-black text-lime-400 uppercase tracking-widest border-b border-slate-800 pb-2 flex items-center gap-2">
                    <Dumbbell className="w-4 h-4" /> 2. Histórico de Atividade & Hábitos
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold">Treinou nos últimos 6 meses?</label>
                      <select
                        value={intTrained}
                        onChange={(e) => setIntTrained(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                      >
                        <option value="sim">Sim, estive treinando</option>
                        <option value="nao">Não, estou sedentário(a)</option>
                      </select>
                    </div>

                    {intTrained === 'sim' && (
                      <div className="space-y-1.5">
                        <label className="text-xs text-slate-400 font-bold">Quantas vezes treinava na semana?</label>
                        <select
                          value={intFreq}
                          onChange={(e) => setIntFreq(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                        >
                          <option value="1">1 a 2 vezes por semana</option>
                          <option value="3">3 a 4 vezes por semana</option>
                          <option value="5">5 ou mais vezes por semana</option>
                        </select>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold">Consumo de Álcool</label>
                      <select
                        value={intAlcohol}
                        onChange={(e) => setIntAlcohol(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                      >
                        <option value="nunca">Não consumo (Zero Álcool)</option>
                        <option value="socialmente">Socialmente (Finais de semana / Moderado)</option>
                        <option value="frequentemente">Frequentemente (Durante a semana / Alto)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Form Section: Rotina Alimentar e Hidratação */}
                <div className="space-y-4">
                  <h4 className="text-sm font-black text-lime-400 uppercase tracking-widest border-b border-slate-800 pb-2 flex items-center gap-2">
                    <Utensils className="w-4 h-4" /> 3. Rotina Alimentar & Hidratação
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold flex items-center gap-1">
                        🌅 Refeições durante o Dia (Café da manhã / Colação)
                      </label>
                      <textarea
                        value={intMealsMorning}
                        onChange={(e) => setIntMealsMorning(e.target.value)}
                        placeholder="Ex: Pão integral com ovos e mamão com aveia"
                        rows={3}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-700 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors resize-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold flex items-center gap-1">
                        ☀️ Refeições durante a Tarde (Almoço / Pré-treino)
                      </label>
                      <textarea
                        value={intMealsAfternoon}
                        onChange={(e) => setIntMealsAfternoon(e.target.value)}
                        placeholder="Ex: Arroz branco, filé de frango grelhado e brócolis"
                        rows={3}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-700 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors resize-none"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold flex items-center gap-1">
                        🌌 Refeições durante a Noite (Jantar / Ceia)
                      </label>
                      <textarea
                        value={intMealsNight}
                        onChange={(e) => setIntMealsNight(e.target.value)}
                        placeholder="Ex: Mandioca cozida com carne moída magra e salada"
                        rows={3}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-700 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors resize-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 max-w-xs">
                    <label className="text-xs text-slate-400 font-bold flex items-center gap-1">
                      <Droplet className="w-3.5 h-3.5 text-sky-400" /> Litros de Água ingeridos por Dia (L)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={intWater}
                      onChange={(e) => setIntWater(e.target.value)}
                      placeholder="Ex: 2.5"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-700 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Buttons block */}
                <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                  {interviewData && (
                    <button
                      type="button"
                      onClick={() => setIsEditingInterview(false)}
                      className="px-6 py-3 rounded-xl border border-slate-800 text-slate-300 hover:text-white transition-all text-xs font-bold"
                    >
                      Cancelar
                    </button>
                  )}
                  <button
                    type="submit"
                    className="bg-lime-400 hover:bg-lime-350 text-slate-950 px-8 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all transform hover:scale-[1.01] shadow-lg shadow-lime-400/10 cursor-pointer"
                  >
                    Salvar Entrevista & Analisar Nutrição
                  </button>
                </div>
              </form>
            ) : (
              // Results dashboard block
              (() => {
                const parsedWeight = parseFloat(interviewData.weight || '0');
                const parsedHeight = parseFloat(interviewData.height || '0');
                const parsedAge = parseInt(interviewData.age || '0');

                // IMC Calculations
                const imc = (parsedWeight && parsedHeight) ? (parsedWeight / Math.pow(parsedHeight / 100, 2)) : 0;
                let imcClass = 'Não disponível';
                let imcColor = 'text-slate-400 border-slate-800 bg-slate-900/50';
                let imcProgressColor = 'bg-slate-400';
                let imcPercent = 0;
                let imcTip = '';

                if (imc > 0) {
                  if (imc < 18.5) {
                    imcClass = 'Abaixo do peso';
                    imcColor = 'text-sky-400 border-sky-400/20 bg-sky-400/5';
                    imcProgressColor = 'bg-sky-400';
                    imcPercent = 30; // mapping representation
                    imcTip = 'Seu IMC aponta que você está abaixo do peso ideal. Foco em um superávit calórico controlado e consumo adequado de carboidratos e proteínas de alto valor biológico.';
                  } else if (imc >= 18.5 && imc <= 24.9) {
                    imcClass = 'Peso saudável';
                    imcColor = 'text-lime-400 border-lime-400/20 bg-lime-400/5';
                    imcProgressColor = 'bg-lime-400';
                    imcPercent = 50;
                    imcTip = 'Excelente! Seu peso está na faixa saudável de IMC. Mantenha os treinos de força de sobrecarga progressiva para otimizar e densificar sua massa magra.';
                  } else if (imc >= 25 && imc <= 29.9) {
                    imcClass = 'Sobrepeso';
                    imcColor = 'text-yellow-400 border-yellow-400/20 bg-yellow-400/5';
                    imcProgressColor = 'bg-yellow-400';
                    imcPercent = 75;
                    imcTip = 'Seu IMC indica leve sobrepeso. Recomenda-se um sutil déficit calórico aliado a treinos regulares de força para priorizar a queima de gordura e blindar seus músculos.';
                  } else {
                    imcClass = 'Obesidade';
                    imcColor = 'text-red-400 border-red-400/20 bg-red-400/5';
                    imcProgressColor = 'bg-red-400';
                    imcPercent = 95;
                    imcTip = 'Seu IMC entra na faixa de obesidade. Um déficit calórico programado com aumento do NEAT (gasto em atividades cotidianas) ajudará na redução de gordura e melhora metabólica geral.';
                  }
                }

                // Ideal Water Recommendation: 35ml per kg of weight
                const idealWater = parsedWeight * 35 / 1000;
                const currentWater = parseFloat(interviewData.waterLiters || '0');
                const waterPercent = Math.min(100, (currentWater / idealWater) * 100);

                // TMB & GET Calculation
                const tmb = parsedWeight * 24;
                let multiplier = 1.2;
                if (interviewData.trainedLast6Months === 'sim') {
                  const freq = interviewData.weeklyFrequency;
                  if (freq === '1') multiplier = 1.375;
                  else if (freq === '3') multiplier = 1.55;
                  else multiplier = 1.725;
                }
                const get = tmb * multiplier;

                // Goals targets
                let targetCalories = get;
                let goalLabel = 'Manutenção de Peso';
                let calActionLabel = 'Manter peso com foco na composição corporal';
                let goalBadgeColor = 'bg-blue-400/15 text-blue-400 border border-blue-400/25';
                if (interviewData.fitnessGoal === 'hipertrofia') {
                  targetCalories = get + 300;
                  goalLabel = 'Hipertrofia Limpa';
                  calActionLabel = 'Superávit calórico controlado (+300 kcal)';
                  goalBadgeColor = 'bg-lime-400/15 text-lime-400 border border-lime-400/25';
                } else if (interviewData.fitnessGoal === 'emagrecimento') {
                  targetCalories = get - 500;
                  goalLabel = 'Déficit Calórico Inteligente';
                  calActionLabel = 'Déficit calórico moderado (-500 kcal)';
                  goalBadgeColor = 'bg-amber-400/15 text-amber-400 border border-amber-400/25';
                }

                // Macronutrients calculations
                const proteinGrams = Math.round(parsedWeight * 2.0);
                const proteinCalories = proteinGrams * 4;
                const fatGrams = Math.round(parsedWeight * 0.9);
                const fatCalories = fatGrams * 9;
                const remainingCalories = targetCalories - proteinCalories - fatCalories;
                const carbGrams = Math.round(Math.max(0, remainingCalories / 4));
                const carbCalories = carbGrams * 4;

                // Alcohol recommendation
                let alcoholFeedback = '';
                let alcoholFeedbackColor = '';
                if (interviewData.alcoholConsumption === 'nunca') {
                  alcoholFeedback = 'Excelente! Zero álcool otimiza a queima de gordura e maximiza a hipertrofia, evitando inflamação sistêmica.';
                  alcoholFeedbackColor = 'text-lime-400 border-lime-400/10 bg-lime-400/5';
                } else if (interviewData.alcoholConsumption === 'socialmente') {
                  alcoholFeedback = 'Consumo social esporádico é administrável. Hidrate-se bem antes, durante e após beber para proteger a síntese proteica.';
                  alcoholFeedbackColor = 'text-yellow-400 border-yellow-400/10 bg-yellow-400/5';
                } else {
                  alcoholFeedback = 'Consumo frequente de álcool inibe a síntese proteica celular e retém água. Tente limitar o consumo para otimizar o ganho de massa magra.';
                  alcoholFeedbackColor = 'text-red-400 border-red-400/10 bg-red-400/5';
                }

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* LEFT COLUMN: ANAMNESE DETAIL */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="bg-slate-900 border border-slate-850 rounded-2xl p-6 space-y-6">
                        
                        {/* Header card info */}
                        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                          <div>
                            <h4 className="font-black text-white text-base uppercase tracking-wide">Ficha Cadastral</h4>
                            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Avaliação inicial salvada</p>
                          </div>
                          <span className={`text-[10px] px-2.5 py-1 rounded-full font-black uppercase tracking-wider ${goalBadgeColor}`}>
                            {goalLabel}
                          </span>
                        </div>

                        {/* Bento boxes */}
                        <div className="grid grid-cols-3 gap-3">
                          <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-center">
                            <p className="text-[10px] text-slate-500 font-bold uppercase">Idade</p>
                            <p className="text-xl font-black text-white">{parsedAge} <span className="text-xs text-slate-400 font-normal">anos</span></p>
                          </div>
                          <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-center">
                            <p className="text-[10px] text-slate-500 font-bold uppercase">Peso</p>
                            <p className="text-xl font-black text-white">{parsedWeight} <span className="text-xs text-slate-400 font-normal">kg</span></p>
                          </div>
                          <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-center">
                            <p className="text-[10px] text-slate-500 font-bold uppercase">Altura</p>
                            <p className="text-xl font-black text-white">{parsedHeight} <span className="text-xs text-slate-400 font-normal">cm</span></p>
                          </div>
                        </div>

                        {/* Core Details list */}
                        <div className="space-y-4 pt-2 text-xs">
                          
                          {/* Training log summary */}
                          <div className="flex items-start gap-3 bg-slate-950 p-3 rounded-xl border border-slate-850">
                            <div className="p-2 bg-lime-400/10 rounded-lg text-lime-400 mt-0.5 animate-pulse">
                              <Dumbbell className="w-4 h-4" />
                            </div>
                            <div className="space-y-0.5">
                              <p className="font-bold text-slate-300">Histórico de Treinos</p>
                              <p className="text-slate-400 text-[11px] leading-relaxed">
                                {interviewData.trainedLast6Months === 'sim' 
                                  ? `Ativo nos últimos 6 meses (Treina cerca de ${interviewData.weeklyFrequency === '1' ? '1 a 2' : interviewData.weeklyFrequency === '3' ? '3 a 4' : '5 ou mais'} vezes por semana).`
                                  : 'Inativo ou sedentário nos últimos 6 meses.'
                                }
                              </p>
                            </div>
                          </div>

                          {/* Alcohol log summary */}
                          <div className={`flex items-start gap-3 p-3 rounded-xl border border-slate-850 ${alcoholFeedbackColor}`}>
                            <div className="p-2 bg-slate-900/55 rounded-lg mt-0.5">
                              <Activity className="w-4 h-4" />
                            </div>
                            <div className="space-y-0.5">
                              <p className="font-bold text-slate-200">Consumo de Álcool</p>
                              <p className="text-[11px] leading-relaxed">{alcoholFeedback}</p>
                            </div>
                          </div>

                        </div>

                        {/* Meals timeline layout */}
                        <div className="space-y-3 pt-2">
                          <h5 className="text-[10px] text-slate-500 font-black uppercase tracking-wider flex items-center gap-1.5">
                            <Utensils className="w-3.5 h-3.5 text-lime-400" /> Registro Diário de Refeições
                          </h5>
                          
                          <div className="space-y-3 pl-2 border-l-2 border-slate-800">
                            <div className="relative pl-4 space-y-1">
                              <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-lime-400 border border-slate-900"></span>
                              <p className="text-[11px] font-bold text-slate-300">🌅 Manhã / Dia</p>
                              <p className="text-[11px] text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-850/40 italic">
                                "{interviewData.mealsMorning}"
                              </p>
                            </div>

                            <div className="relative pl-4 space-y-1">
                              <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-yellow-400 border border-slate-900"></span>
                              <p className="text-[11px] font-bold text-slate-300">☀️ Tarde / Almoço</p>
                              <p className="text-[11px] text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-850/40 italic">
                                "{interviewData.mealsAfternoon}"
                              </p>
                            </div>

                            <div className="relative pl-4 space-y-1">
                              <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-400 border border-slate-900"></span>
                              <p className="text-[11px] font-bold text-slate-300">🌌 Noite / Jantar</p>
                              <p className="text-[11px] text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-850/40 italic">
                                "{interviewData.mealsNight}"
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Refazer Button */}
                        <div className="pt-4 border-t border-slate-800">
                          <button
                            onClick={() => setIsEditingInterview(true)}
                            className="w-full bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 text-xs font-bold py-2.5 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <ClipboardList className="w-3.5 h-3.5" /> Atualizar Respostas
                          </button>
                        </div>

                      </div>
                    </div>

                    {/* RIGHT COLUMN: SMART DIET/NUTRITION PRE-CALCULATIONS */}
                    <div className="lg:col-span-7 space-y-6">
                      <div className="bg-slate-900 border border-slate-850 rounded-2xl p-6 space-y-6">
                        
                        {/* Title block */}
                        <div className="border-b border-slate-800 pb-4">
                          <h4 className="font-black text-white text-base uppercase tracking-wide flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-lime-400" /> Dicas & Análise de Nutrição Científica
                          </h4>
                          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest">
                            Metas baseadas em diretrizes nutricionais clínicas e de alto rendimento esportivo
                          </p>
                        </div>

                        {/* Diagnósticos Bento layout */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          
                          {/* IMC Metric */}
                          <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-2">
                            <div className="flex items-center justify-between">
                              <p className="text-xs font-bold text-slate-400">Classificação de IMC</p>
                              <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                                {imc.toFixed(1)} Kg/m²
                              </span>
                            </div>
                            <div className="pt-1">
                              <p className={`text-sm font-black uppercase ${imcProgressColor} bg-clip-text text-transparent`}>
                                {imcClass}
                              </p>
                              <p className="text-[10px] text-slate-400 leading-relaxed mt-1">{imcTip}</p>
                            </div>
                            
                            {/* Simple Visual progress bar */}
                            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden mt-2">
                              <div className={`h-full ${imcProgressColor} rounded-full`} style={{ width: `${imcPercent}%` }}></div>
                            </div>
                          </div>

                          {/* Water recommendation */}
                          <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-2 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between">
                                <p className="text-xs font-bold text-slate-400">Meta de Hidratação Diária</p>
                                <span className="text-[10px] bg-sky-400/10 text-sky-400 border border-sky-400/20 px-2 py-0.5 rounded font-mono">
                                  {idealWater.toFixed(1)}L Ideal
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-400 leading-relaxed mt-2">
                                {currentWater < idealWater 
                                  ? `⚠️ Atualmente você consome ${currentWater.toFixed(1)}L por dia, o que está abaixo dos ${idealWater.toFixed(1)}L necessários para o seu peso. Beba mais água para regenerar tecidos e lubrificar articulações!`
                                  : `✅ Parabéns! Seu consumo diário de ${currentWater.toFixed(1)}L atinge com margem de segurança seus ${idealWater.toFixed(1)}L recomendados. Excelente nível de hidratação!`
                                }
                              </p>
                            </div>

                            {/* Water scale bar */}
                            <div className="space-y-1 pt-1">
                              <div className="flex justify-between text-[9px] font-bold text-slate-500">
                                <span>{currentWater}L Atual</span>
                                <span>{idealWater.toFixed(1)}L Meta</span>
                              </div>
                              <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                                <div className="h-full bg-sky-400 rounded-full transition-all" style={{ width: `${waterPercent}%` }}></div>
                              </div>
                            </div>
                          </div>

                        </div>

                        {/* Energy values banner (TMB / GET / Alvo) */}
                        <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-4">
                          <h5 className="text-[10px] text-slate-500 font-black uppercase tracking-wider flex items-center gap-1.5">
                            <Flame className="w-3.5 h-3.5 text-lime-400" /> Balanço Calórico Estimado
                          </h5>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="space-y-0.5">
                              <p className="text-[10px] text-slate-500 font-bold uppercase">Basal (TMB)</p>
                              <p className="text-sm font-black text-white">{Math.round(tmb)} kcal</p>
                              <p className="text-[9px] text-slate-400">Gasto parado em repouso</p>
                            </div>
                            <div className="space-y-0.5 border-t sm:border-t-0 sm:border-l border-slate-850 pt-2 sm:pt-0 sm:pl-4">
                              <p className="text-[10px] text-slate-500 font-bold uppercase">Gasto Ativo (GET)</p>
                              <p className="text-sm font-black text-white">{Math.round(get)} kcal</p>
                              <p className="text-[9px] text-slate-400">Gasto diário total médio</p>
                            </div>
                            <div className="space-y-0.5 border-t sm:border-t-0 sm:border-l border-slate-850 pt-2 sm:pt-0 sm:pl-4">
                              <p className="text-[10px] text-lime-400 font-bold uppercase">Alvo Recomendado</p>
                              <p className="text-sm font-black text-lime-400">{Math.round(targetCalories)} kcal</p>
                              <p className="text-[9px] text-lime-300/80 font-bold">{goalLabel}</p>
                            </div>
                          </div>

                          <div className="text-[10px] text-slate-400 pt-1 leading-relaxed border-t border-slate-850">
                            📌 <strong>Fórmula de Esporte:</strong> {calActionLabel}. Consumir calorias em harmonia com essa estimativa ajudará a impulsionar sua performance sem comprometer seus estoques musculares.
                          </div>
                        </div>

                        {/* Suggested Macronutrients distribution */}
                        <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-4">
                          <h5 className="text-[10px] text-slate-500 font-black uppercase tracking-wider flex items-center gap-1.5">
                            <Activity className="w-3.5 h-3.5 text-lime-400" /> Distribuição de Macronutrientes Diários
                          </h5>

                          <div className="space-y-4">
                            
                            {/* Proteínas */}
                            <div className="space-y-1.5">
                              <div className="flex justify-between text-xs font-bold">
                                <span className="text-white">🥩 Proteínas (2.0g/kg)</span>
                                <span className="text-lime-400 font-mono">{proteinGrams}g <span className="text-[10px] text-slate-500">({proteinCalories} kcal)</span></span>
                              </div>
                              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                                <div className="h-full bg-lime-400 rounded-full" style={{ width: '35%' }}></div>
                              </div>
                              <p className="text-[9px] text-slate-400 leading-tight">
                                Fundamental para a síntese proteica celular, recuperação das fibras lesionadas e sinalização hipertrófica.
                              </p>
                            </div>

                            {/* Gorduras */}
                            <div className="space-y-1.5">
                              <div className="flex justify-between text-xs font-bold">
                                <span className="text-white">🥑 Gorduras (0.9g/kg)</span>
                                <span className="text-yellow-400 font-mono">{fatGrams}g <span className="text-[10px] text-slate-500">({fatCalories} kcal)</span></span>
                              </div>
                              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                                <div className="h-full bg-yellow-400 rounded-full" style={{ width: '20%' }}></div>
                              </div>
                              <p className="text-[9px] text-slate-400 leading-tight">
                                Regulação hormonal, absorção de vitaminas lipossolúveis (A, D, E, K) e suporte à integridade das membranas celulares.
                              </p>
                            </div>

                            {/* Carboidratos */}
                            <div className="space-y-1.5">
                              <div className="flex justify-between text-xs font-bold">
                                <span className="text-white">🍚 Carboidratos (Restante Energético)</span>
                                <span className="text-indigo-400 font-mono">{carbGrams}g <span className="text-[10px] text-slate-500">({carbCalories} kcal)</span></span>
                              </div>
                              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-400 rounded-full" style={{ width: '45%' }}></div>
                              </div>
                              <p className="text-[9px] text-slate-400 leading-tight">
                                Sua fonte primária de glicogênio muscular. Essencial para manter a intensidade nos treinos pesados de força.
                              </p>
                            </div>

                          </div>

                          <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-lg text-[10px] text-slate-400 leading-relaxed">
                            💡 <strong>Alinhamento Prático:</strong> Priorize alimentos limpos e naturais. Evite óleos vegetais refinados, açúcar em excesso e ultraprocessados. Use as proteínas como base estrutural das suas principais refeições.
                          </div>

                        </div>

                      </div>
                    </div>

                    {/* NEW BLOCK: 3 MEAL/MENU SUGGESTIONS BY DAY OF THE WEEK */}
                    {(() => {
                      const suggestions = getDietSuggestions(interviewData.fitnessGoal);
                      const currentOptionKey = `option${activeDietOption}` as 'option1' | 'option2' | 'option3';
                      const selectedOption = suggestions[currentOptionKey] || suggestions.option1;
                      const currentDayKey = activeDietDay;
                      const selectedDayData = selectedOption.days[currentDayKey] || selectedOption.days.seg;

                      return (
                        <div className="lg:col-span-12 bg-slate-900 border border-slate-850 rounded-2xl p-6 space-y-6">
                          <div className="border-b border-slate-800 pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div>
                              <h4 className="font-black text-white text-base uppercase tracking-wide flex items-center gap-2">
                                <Utensils className="w-5 h-5 text-lime-400" /> Sugestões de Cardápio por Dias da Semana (3 Opções)
                              </h4>
                              <p className="text-xs text-slate-400 mt-1">
                                Selecione uma das 3 opções de cardápio inteligente geradas especialmente para sua meta de <strong>{goalLabel}</strong>:
                              </p>
                            </div>

                            {/* Option Selectors */}
                            <div className="flex flex-wrap gap-2">
                              {([1, 2, 3] as const).map((optNum) => {
                                const isSelected = activeDietOption === optNum;
                                return (
                                  <button
                                    key={optNum}
                                    onClick={() => setActiveDietOption(optNum)}
                                    className={`px-3 py-1.5 text-[11px] font-bold rounded-lg border transition-all cursor-pointer ${
                                      isSelected
                                        ? 'bg-lime-400 text-slate-950 border-lime-400 font-black shadow-md shadow-lime-400/10'
                                        : 'bg-slate-950 text-slate-400 border-slate-850 hover:text-white hover:border-slate-700'
                                    }`}
                                  >
                                    Opção {optNum}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Selected Option Banner Name */}
                          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <div className="space-y-1">
                              <span className="text-[9px] bg-lime-400/10 text-lime-400 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                                Cardápio Ativo
                              </span>
                              <h5 className="text-sm font-black text-white">{selectedOption.name}</h5>
                            </div>
                            <div className="text-[11px] text-slate-400 leading-relaxed max-w-md">
                              Cardápio estruturado para atingir o aporte ideal de macros diários, distribuídos estrategicamente ao longo de todos os dias da semana.
                            </div>
                          </div>

                          {/* Days of the Week Selector bar */}
                          <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-thin border-b border-slate-800">
                            {([
                              { key: 'seg', label: 'SEG' },
                              { key: 'ter', label: 'TER' },
                              { key: 'qua', label: 'QUA' },
                              { key: 'qui', label: 'QUI' },
                              { key: 'sex', label: 'SEX' },
                              { key: 'sab', label: 'SÁB' },
                              { key: 'dom', label: 'DOM' }
                            ] as const).map((dayItem) => {
                              const isSelectedDay = activeDietDay === dayItem.key;
                              return (
                                <button
                                  key={dayItem.key}
                                  onClick={() => setActiveDietDay(dayItem.key)}
                                  className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all border-t border-x cursor-pointer ${
                                    isSelectedDay
                                      ? 'bg-slate-950 text-lime-400 border-slate-800 font-black relative -bottom-[1px]'
                                      : 'bg-transparent text-slate-500 border-transparent hover:text-slate-300'
                                  }`}
                                >
                                  {dayItem.label}
                                </button>
                              );
                            })}
                          </div>

                          {/* Active Day Meals display */}
                          <div className="bg-slate-950 p-6 rounded-xl border border-slate-850 space-y-6">
                            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                              <h6 className="font-bold text-sm text-white flex items-center gap-2 uppercase tracking-wider">
                                <Calendar className="w-4 h-4 text-lime-400" /> {selectedDayData.title}
                              </h6>
                              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">
                                Meta do dia ativa
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                              {[
                                { title: '🌅 Café da Manhã', val: selectedDayData.breakfast, color: 'border-amber-400/10 hover:border-amber-400/30' },
                                { title: '🍎 Lanche da Manhã', val: selectedDayData.snack1, color: 'border-lime-400/10 hover:border-lime-400/30' },
                                { title: '☀️ Almoço', val: selectedDayData.lunch, color: 'border-yellow-400/10 hover:border-yellow-400/30' },
                                { title: '🥛 Lanche da Tarde', val: selectedDayData.snack2, color: 'border-orange-400/10 hover:border-orange-400/30' },
                                { title: '🌌 Jantar', val: selectedDayData.dinner, color: 'border-indigo-400/10 hover:border-indigo-400/30' },
                                { title: '💤 Ceia / Pós-Treino', val: selectedDayData.supper, color: 'border-pink-400/10 hover:border-pink-400/30' }
                              ].map((meal, index) => (
                                <div key={index} className={`bg-slate-900/60 border rounded-xl p-4 space-y-2 flex flex-col justify-between transition-all duration-300 ${meal.color}`}>
                                  <div className="space-y-1">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{meal.title}</span>
                                    <p className="text-xs text-slate-200 leading-relaxed font-medium">{meal.val}</p>
                                  </div>
                                  <div className="flex items-center justify-end gap-1 text-[9px] text-slate-500 font-bold uppercase pt-2 border-t border-slate-850/40">
                                    <span>Consumo planejado</span>
                                    <Check className="w-3 h-3 text-lime-400" />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* TAB 2: ONLINE BOOKING SYSTEM */}
        {activeTab === 'booking' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-black text-white uppercase tracking-wider">Agendamento de Treino</h3>
              <p className="text-slate-400 text-sm">Marque sua aula experimental ou avaliação física diretamente na minha agenda virtual</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Calendar Selector Card */}
              <form onSubmit={handleBooking} className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-5">
                <h4 className="font-bold text-white text-sm uppercase tracking-wide border-b border-slate-800 pb-2">Nova Reserva</h4>
                
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-bold">Seu Nome Completo</label>
                  <input 
                    type="text" 
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="Digite seu nome"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:border-lime-400 text-sm transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold">Dia da Semana</label>
                    <select 
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-lime-400 transition-colors"
                    >
                      <option value="Segunda-feira">Segunda-feira</option>
                      <option value="Terça-feira">Terça-feira</option>
                      <option value="Quarta-feira">Quarta-feira</option>
                      <option value="Quinta-feira">Quinta-feira</option>
                      <option value="Sexta-feira">Sexta-feira</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold">Horário Disponível</label>
                    <select 
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-lime-400 transition-colors"
                    >
                      <option value="07:00">07:00 (Ocupado)</option>
                      <option value="08:00">08:00 (Disponível)</option>
                      <option value="09:00">09:00 (Disponível)</option>
                      <option value="10:00">10:00 (Disponível)</option>
                      <option value="14:00">14:00 (Disponível)</option>
                      <option value="15:00">15:00 (Disponível)</option>
                      <option value="16:00">16:00 (Ocupado)</option>
                      <option value="18:00">18:00 (Disponível)</option>
                      <option value="19:00">19:00 (Disponível)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-bold">Objetivo Principal</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Hipertrofia', 'Emagrecimento', 'Saúde'].map((goal) => (
                      <button
                        type="button"
                        key={goal}
                        onClick={() => setBookingGoal(goal)}
                        className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                          bookingGoal === goal 
                            ? 'bg-lime-400 text-slate-950 border-lime-400' 
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {goal}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-lime-400 hover:bg-lime-350 text-slate-950 py-3 rounded-xl font-black text-sm tracking-wide transition-colors"
                >
                  Confirmar Agendamento Online
                </button>
              </form>

              {/* Active Reservations */}
              <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl flex flex-col justify-between">
                <div className="space-y-4">
                  <h4 className="font-bold text-white text-sm uppercase tracking-wide border-b border-slate-800 pb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-lime-400" /> Meus Agendamentos ({appointments.length})
                  </h4>

                  {appointments.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 text-sm">
                      Nenhum agendamento ativo. Preencha o formulário para reservar!
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                      {appointments.map((app) => (
                        <div key={app.id} className="bg-slate-950 border border-slate-850 p-3.5 rounded-xl flex items-center justify-between gap-3">
                          <div className="space-y-1">
                            <p className="font-bold text-sm text-white">{app.name}</p>
                            <div className="flex gap-2 text-[11px] text-slate-400 font-semibold">
                              <span>📅 {app.date}</span>
                              <span>•</span>
                              <span className="text-lime-400">⏰ {app.time}</span>
                            </div>
                            <span className="inline-block bg-slate-900 text-slate-300 text-[10px] px-2 py-0.5 rounded font-bold border border-slate-800">
                              Foco: {app.goal}
                            </span>
                          </div>
                          <button 
                            onClick={() => cancelAppointment(app.id)}
                            className="text-slate-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-slate-950 border border-slate-850 p-3.5 rounded-xl mt-4">
                  <p className="text-xs text-lime-400 font-bold mb-1">💡 ATENÇÃO ÀS REGRAS:</p>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Cancelamentos ou alterações devem ser feitos com no mínimo 2 horas de antecedência para liberação do horário.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: SUBSCRIPTION PLANS & CHECKOUT */}
        {activeTab === 'plans' && (
          <div className="space-y-10 animate-fadeIn">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h3 className="text-2xl font-black text-white uppercase tracking-wider">Acesso Exclusivo e Planos</h3>
              <p className="text-slate-400 text-sm">Inscreva-se em um plano de recorrência seguro para liberar o aplicativo de treinos VIP, suporte prioritário e acompanhamento diário</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { name: 'Plano Mensal Start', price: '149,90', period: 'mês', focus: 'Ideal para iniciantes', features: ['Treinos personalizados mensais', 'Visualização de gráficos de evolução', 'Suporte chat básico', 'Acesso à Área VIP básica'] },
                { name: 'Plano Anual Elite', price: '89,90', period: 'mês', focus: 'Estilo de vida definitivo', features: ['Treino VIP completo (A, B e C)', 'Gerador de Treinos com IA ilimitado', 'Suporte 1-on-1 ultra-rápido com Léo', 'Relatórios mensais de progresso PDF', 'Dicas semanais de nutrição', 'Notificações push prioritárias'], popular: true },
                { name: 'Plano Trimestral Focus', price: '119,90', period: 'mês', focus: 'Para quem busca consistência', features: ['Treino personalizado (Divisões A e B)', 'Gráficos de evolução avançados', 'Suporte chat 1-on-1 com Léo', 'Lembretes automáticos diários'] }
              ].sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0)).map((plan, i) => (
                <div key={i} className={`bg-slate-900 border p-6 rounded-2xl flex flex-col justify-between relative ${
                  plan.popular ? 'border-lime-400 shadow-xl shadow-lime-400/5' : 'border-slate-850'
                }`}>
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-lime-400 text-slate-950 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                      Mais Recomendado
                    </span>
                  )}
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-white text-lg">{plan.name}</h4>
                      <p className="text-slate-400 text-xs font-semibold">{plan.focus}</p>
                    </div>

                    <div className="flex items-baseline gap-1 py-2 border-y border-slate-800">
                      <span className="text-xs text-slate-400">R$</span>
                      <span className="text-3xl font-black text-white">{plan.price}</span>
                      <span className="text-xs text-slate-400">/{plan.period}</span>
                    </div>

                    <ul className="space-y-2.5 text-xs text-slate-300">
                      {plan.features.map((feat, j) => (
                        <li key={j} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-lime-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button 
                    onClick={() => { setSelectedPlan(plan); setIsCheckoutOpen(true); }}
                    className={`w-full mt-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-colors ${
                      plan.popular 
                        ? 'bg-lime-400 hover:bg-lime-350 text-slate-950' 
                        : 'bg-slate-950 text-lime-400 border border-lime-400/30 hover:bg-lime-400/10'
                    }`}
                  >
                    Assinar Plano VIP
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PREMIUM EXCLUSIVE MEMBERS AREA */}
        {activeTab === 'vip' && (
          <div className="space-y-8 animate-fadeIn">
            {!isVip ? (
              <div className="max-w-md mx-auto text-center bg-slate-900 border border-slate-850 p-8 rounded-2xl space-y-6 shadow-2xl">
                <div className="bg-lime-400/10 p-4 rounded-full w-fit mx-auto text-lime-400">
                  <ShieldCheck className="w-12 h-12" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white uppercase tracking-wide">Área Restrita aos Membros VIP</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Desbloqueie sua ficha de treinos completa dividida em rotinas estruturadas, gerador de exercícios por IA e calculadora de descansos.
                  </p>
                </div>
                <button 
                  onClick={() => setActiveTab('plans')}
                  className="w-full bg-lime-400 hover:bg-lime-350 text-slate-950 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-colors"
                >
                  Liberar Acesso Agora
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                
                {/* VIP Dashboard banner */}
                <div className="bg-gradient-to-r from-lime-950 to-slate-950 border border-lime-400/20 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="space-y-1 text-center md:text-left">
                    <h3 className="text-lg font-black text-lime-400 uppercase tracking-widest flex items-center justify-center md:justify-start gap-2">
                      <ShieldCheck className="w-5 h-5" /> Ficha de Treinos Ativa
                    </h3>
                    <p className="text-xs text-slate-300">Seja bem-vindo, {studentName || 'Atleta VIP'}! Siga a planilha abaixo e anote suas cargas.</p>
                  </div>
                  
                  {/* Micro rest timer */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 flex items-center gap-3">
                    <div className="text-center">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Cronômetro de Descanso</p>
                      <p className="text-lg font-black text-lime-400 tracking-wider">
                        {Math.floor(timerSeconds / 60)}:{(timerSeconds % 60).toString().padStart(2, '0')}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <button 
                        onClick={() => setTimerActive(!timerActive)}
                        className={`p-1.5 rounded-lg text-slate-900 ${timerActive ? 'bg-amber-400' : 'bg-lime-400'}`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </button>
                      <button 
                        onClick={() => { setTimerSeconds(60); setTimerActive(false); }}
                        className="p-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-200"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Training Plans Tabs */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Dynamic training list card */}
                  <div className="lg:col-span-2 bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-2">
                      <h4 className="font-bold text-white text-sm uppercase tracking-wider">Planilha Semanal de Exercícios</h4>
                      
                      {/* Division Switch */}
                      <div className="flex space-x-1">
                        {(['A', 'B', 'C'] as const).map((division) => (
                          <button
                            key={division}
                            onClick={() => setActiveWorkoutTab(division)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                              activeWorkoutTab === division 
                                ? 'bg-lime-400 text-slate-950 font-black' 
                                : 'bg-slate-950 text-slate-400 hover:text-white'
                            }`}
                          >
                            Treino {division}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Exercise items list */}
                    <div className="space-y-3.5">
                      {((activeWorkoutTab === 'A' ? workoutA : activeWorkoutTab === 'B' ? workoutB : workoutC)).map((ex, idx) => (
                        <div 
                          key={idx} 
                          className={`p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap ${
                            ex.completed 
                              ? 'bg-slate-950/40 border-lime-400/20 opacity-60' 
                              : 'bg-slate-950 border-slate-850 hover:border-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => toggleExercise(activeWorkoutTab, idx)}
                              className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                                ex.completed ? 'bg-lime-400 border-lime-400 text-slate-950' : 'border-slate-800 hover:border-slate-700'
                              }`}
                            >
                              {ex.completed && <Check className="w-3.5 h-3.5 stroke-[4]" />}
                            </button>
                            <div className="flex flex-col">
                              <div className="flex items-center gap-2 flex-wrap">
                                <p className={`text-sm font-bold ${ex.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>{ex.name}</p>
                                <button
                                  onClick={() => setSelectedVideoExercise({ name: ex.name, url: getExerciseVideoUrl(ex.name) })}
                                  className="text-slate-500 hover:text-lime-400 p-1 rounded-md hover:bg-slate-900 transition-all flex items-center gap-1 text-[10px] font-black uppercase tracking-wider cursor-pointer shrink-0"
                                  title="Ver Vídeo de Execução Correta"
                                >
                                  <Video className="w-3.5 h-3.5 text-lime-400" />
                                  <span>Vídeo</span>
                                </button>
                              </div>
                              <p className="text-xs text-slate-400">{ex.sets} séries x {ex.reps} reps</p>
                            </div>
                          </div>

                          {/* Weight adjustment buttons */}
                          <div className="flex items-center gap-2 ml-auto">
                            <span className="text-xs text-slate-400 font-bold">Carga:</span>
                            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg">
                              <button 
                                onClick={() => adjustWeight(activeWorkoutTab, idx, -2)}
                                className="px-2 py-1 text-slate-400 hover:text-white text-xs transition-colors"
                              >
                                -
                              </button>
                              <span className="px-2.5 text-xs font-mono font-bold text-lime-400">{ex.weight} kg</span>
                              <button 
                                onClick={() => adjustWeight(activeWorkoutTab, idx, 2)}
                                className="px-2 py-1 text-slate-400 hover:text-white text-xs transition-colors"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Progress tracking bar */}
                    <div className="pt-2">
                      {(() => {
                        const list = activeWorkoutTab === 'A' ? workoutA : activeWorkoutTab === 'B' ? workoutB : workoutC;
                        const done = list.filter(e => e.completed).length;
                        const pct = Math.round((done / list.length) * 100);
                        return (
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-xs font-bold text-slate-400">
                              <span>Progresso do Treino</span>
                              <span className="text-lime-400">{pct}% Concluído</span>
                            </div>
                            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                              <div className="bg-lime-400 h-full transition-all duration-300" style={{ width: `${pct}%` }}></div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                  </div>

                  {/* Right Column: In-Person Slots & AI Generator */}
                  <div className="space-y-6">

                    {/* Agenda Presencial - Horários Liberados */}
                    <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-5">
                      <div>
                        <h4 className="font-bold text-white text-sm uppercase tracking-wide border-b border-slate-800 pb-2 flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-lime-400" /> Agenda Presencial - Horários Liberados
                        </h4>
                        <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                          Como aluno VIP, você tem direito a agendar sessões de treino presencial comigo. Veja abaixo as janelas e horários liberados para esta semana:
                        </p>
                      </div>

                      <div className="space-y-3">
                        {[
                          { day: 'Segunda-Feira', hours: ['06:00 - 07:00', '08:00 - 09:00', '19:00 - 20:00'], status: 'Disponível' },
                          { day: 'Terça-Feira', hours: ['07:00 - 08:00', '18:00 - 19:00', '20:00 - 21:00'], status: 'Disponível' },
                          { day: 'Quarta-Feira', hours: ['06:00 - 07:00', '08:00 - 09:00', '19:00 - 20:00'], status: 'Disponível' },
                          { day: 'Quinta-Feira', hours: ['07:00 - 08:00', '18:00 - 19:00', '20:00 - 21:00'], status: 'Disponível' },
                          { day: 'Sexta-Feira', hours: ['06:00 - 07:00', '08:00 - 09:00', '16:00 - 17:00'], status: 'Disponível' },
                          { day: 'Sábado', hours: ['08:00 - 09:00', '10:00 - 11:00'], status: 'Disponível' }
                        ].map((agenda, i) => (
                          <div key={i} className="bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-black text-slate-200">{agenda.day}</span>
                              <span className="text-[9px] bg-lime-400/10 text-lime-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                                {agenda.status}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {agenda.hours.map((hour, j) => (
                                <span key={j} className="text-[10px] bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded-md font-mono flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse"></span>
                                  {hour}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-[10px] text-slate-400 leading-relaxed">
                        💡 <strong>Regra de Reserva:</strong> Fale diretamente comigo no **Suporte Chat** no canto inferior direito para reservar seu horário de treino presencial.
                      </div>
                    </div>

                    {/* AI Custom Workout Generator Panel */}
                    <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-5">
                    <div>
                      <h4 className="font-bold text-white text-sm uppercase tracking-wide border-b border-slate-800 pb-2 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-lime-400" /> Gerador Inteligente de Treinos
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        Gere uma variação alternativa de treino de alta intensidade usando nossa inteligência artificial para quebrar platôs.
                      </p>
                    </div>

                    <div className="space-y-3.5 text-xs">
                      <div className="space-y-1.5">
                        <label className="text-slate-400 font-bold">Foco do Treino</label>
                        <select 
                          value={customGoal}
                          onChange={(e) => setCustomGoal(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-lime-400 transition-colors"
                        >
                          <option value="Emagrecimento">Emagrecimento e Definição</option>
                          <option value="Hipertrofia">Hipertrofia e Massa Magra</option>
                          <option value="Funcional">Funcional e Resistência Cardíaca</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="text-slate-400 font-bold">Duração Estimada</label>
                          <select 
                            value={customDuration}
                            onChange={(e) => setCustomDuration(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-slate-200 focus:outline-none focus:border-lime-400 transition-colors"
                          >
                            <option value="30 min">30 minutos (Rápido)</option>
                            <option value="45 min">45 minutos</option>
                            <option value="60 min">60 minutos (Intenso)</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-slate-400 font-bold">Nível de Treino</label>
                          <select 
                            value={customLevel}
                            onChange={(e) => setCustomLevel(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-slate-200 focus:outline-none focus:border-lime-400 transition-colors"
                          >
                            <option value="Iniciante">Iniciante</option>
                            <option value="Intermediário">Intermediário</option>
                            <option value="Avançado">Avançado</option>
                          </select>
                        </div>
                      </div>

                      <button 
                        onClick={handleGenerateWorkout}
                        className="w-full bg-lime-400 hover:bg-lime-350 text-slate-950 py-2.5 rounded-lg font-black text-xs transition-colors uppercase tracking-wider"
                      >
                        Gerar Variação de Treino
                      </button>
                    </div>

                    {generatedWorkout && (
                      <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-3">
                        <p className="text-xs font-black text-lime-400 flex items-center gap-1">
                          <Play className="w-3 h-3 fill-current" /> Treino Alternativo Gerado:
                        </p>
                        <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                          {generatedWorkout.map((ex, i) => (
                            <div key={i} className="text-xs border-b border-slate-900 pb-1.5 last:border-0 last:pb-0 flex items-center justify-between gap-2">
                              <div>
                                <p className="font-bold text-slate-200">{ex.name}</p>
                                <p className="text-[10px] text-slate-400">{ex.sets} séries x {ex.reps} reps</p>
                              </div>
                              <button
                                onClick={() => setSelectedVideoExercise({ name: ex.name, url: getExerciseVideoUrl(ex.name) })}
                                className="text-slate-500 hover:text-lime-400 p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                                title="Ver Vídeo de Execução"
                              >
                                <Video className="w-3.5 h-3.5 text-lime-400" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                </div>

              </div>

            </div>
            )}
          </div>
        )}

        {/* TAB 5: AUTOMATIC PROGRESS REPORTS */}
        {activeTab === 'progress' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-black text-white uppercase tracking-wider">Acompanhamento e Métricas</h3>
              <p className="text-slate-400 text-sm">Registre suas medidas corporais para acompanhar a curva de evolução automaticamente</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Add Progress Metrics Form */}
              <form onSubmit={handleAddProgress} className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
                <h4 className="font-bold text-white text-sm uppercase tracking-wide border-b border-slate-800 pb-2">Novo Registro</h4>
                
                <div className="space-y-1.5 text-xs">
                  <label className="text-slate-400 font-bold">Peso Corporal (kg)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    value={logWeight}
                    onChange={(e) => setLogWeight(e.target.value)}
                    placeholder="Ex: 79.5"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-lime-400 transition-colors"
                    required
                  />
                </div>

                <div className="space-y-1.5 text-xs">
                  <label className="text-slate-400 font-bold">Percentual de Gordura (%)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    value={logBF}
                    onChange={(e) => setLogBF(e.target.value)}
                    placeholder="Ex: 18.5"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-lime-400 transition-colors"
                    required
                  />
                </div>

                <div className="space-y-1.5 text-xs">
                  <label className="text-slate-400 font-bold">Circunferência de Cintura (cm - Opcional)</label>
                  <input 
                    type="number" 
                    value={logWaist}
                    onChange={(e) => setLogWaist(e.target.value)}
                    placeholder="Ex: 88"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-lime-400 transition-colors"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-lime-400 hover:bg-lime-350 text-slate-950 py-3 rounded-xl font-black text-xs transition-colors uppercase tracking-wider"
                >
                  Registrar Progresso
                </button>
              </form>

              {/* Evolution Graphs (Interactive custom SVG chart) */}
              <div className="md:col-span-2 bg-slate-900 border border-slate-850 p-6 rounded-2xl flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="font-bold text-white text-sm uppercase tracking-wide border-b border-slate-800 pb-2 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-lime-400" /> Curva de Peso e Gordura Corporal
                  </h4>
                </div>

                {/* SVG Line Chart */}
                <div className="relative w-full h-44 bg-slate-950/60 rounded-xl p-3 border border-slate-900 flex flex-col justify-between">
                  {progressLogs.length < 2 ? (
                    <p className="text-xs text-slate-500 m-auto">Registre ao menos 2 datas para construir a linha de evolução.</p>
                  ) : (
                    <div className="w-full h-full relative">
                      <svg viewBox="0 0 500 150" className="w-full h-full">
                        {/* Grids */}
                        <line x1="0" y1="37" x2="500" y2="37" stroke="#1e293b" strokeDasharray="3 3" />
                        <line x1="0" y1="75" x2="500" y2="75" stroke="#1e293b" strokeDasharray="3 3" />
                        <line x1="0" y1="112" x2="500" y2="112" stroke="#1e293b" strokeDasharray="3 3" />

                        {/* Line Curve */}
                        {(() => {
                          const points = progressLogs.map((log, i) => {
                            const x = (i / (progressLogs.length - 1)) * 480 + 10;
                            const y = 140 - ((log.weight - minWeight) / weightRange) * 110;
                            return `${x},${y}`;
                          });
                          return (
                            <>
                              <polyline
                                fill="none"
                                stroke="#a3e635"
                                strokeWidth="3"
                                points={points.join(' ')}
                                className="transition-all duration-500"
                              />
                              {/* Glowing Area beneath */}
                              <path
                                d={`M 10 140 L ${points.map(p => p).join(' L ')} L ${480 + 10} 140 Z`}
                                fill="url(#lime-gradient)"
                                opacity="0.1"
                              />
                            </>
                          );
                        })()}

                        {/* Data Circle Markers */}
                        {progressLogs.map((log, i) => {
                          const x = (i / (progressLogs.length - 1)) * 480 + 10;
                          const y = 140 - ((log.weight - minWeight) / weightRange) * 110;
                          return (
                            <g key={i} className="group cursor-pointer">
                              <circle cx={x} cy={y} r="5" fill="#a3e635" stroke="#0f172a" strokeWidth="2" />
                              <text x={x} y={y - 12} textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="bold">
                                {log.weight}kg
                              </text>
                              <text x={x} y="145" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="bold">
                                {log.date}
                              </text>
                            </g>
                          );
                        })}

                        {/* Gradients definition */}
                        <defs>
                          <linearGradient id="lime-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#a3e635" />
                            <stop offset="100%" stopColor="#a3e635" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  )}
                </div>

                {/* Auto Motivational Advice */}
                <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-1.5 text-xs">
                  <p className="text-lime-400 font-bold flex items-center gap-1.5">
                    <Award className="w-4 h-4" /> Relatório de Feedback Automático:
                  </p>
                  {progressLogs.length > 0 ? (
                    (() => {
                      const latest = progressLogs[progressLogs.length - 1];
                      const first = progressLogs[0];
                      const totalLoss = first.weight - latest.weight;
                      return (
                        <p className="text-slate-300 leading-relaxed">
                          Desde o início ({first.date}), você reduziu um total de <strong className="text-white">{totalLoss.toFixed(1)} kg</strong>. 
                          Seu último percentual de gordura registrado foi de <strong className="text-white">{latest.bodyFat}%</strong>. 
                          {totalLoss > 0 
                            ? ' O déficit calórico está perfeitamente alinhado. Mantenha os treinos de força para proteger sua massa magra!'
                            : ' Mantenha a disciplina na pesagem e certifique-se de registrar suas cargas com consistência.'
                          }
                        </p>
                      );
                    })()
                  ) : (
                    <p className="text-slate-400">Preencha o registro para receber feedback de evolução imediato.</p>
                  )}
                </div>

              </div>

            </div>

            {/* Resumo de Dias da Semana - Planejamento Semanal de Treino */}
            <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6">
              <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h4 className="font-bold text-white text-base uppercase tracking-wide flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-lime-400" /> Planejamento Semanal de Treinos Recomendados
                  </h4>
                  <p className="text-xs text-slate-400">
                    Sua divisão de treinos recomendada para garantir a melhor evolução física, otimizando o descanso e os estímulos.
                  </p>
                </div>
                <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-850 text-[10px] text-lime-400 font-bold uppercase tracking-wider flex items-center gap-1.5 self-start sm:self-center">
                  <span className="w-2 h-2 rounded-full bg-lime-400 animate-ping"></span>
                  Plano Ativo
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
                {[
                  { day: 'Segunda-feira', label: 'SEG', title: 'Peito e Bíceps', desc: 'Combinação clássica de força empurrar/puxar.', icon: Dumbbell, color: 'border-lime-500/20 bg-lime-500/5 text-lime-400', exercises: ['Supino Reto com Barra', 'Crucifixo Inclinado', 'Rosca Direta com Barra W', 'Rosca Martelo com Halteres'] },
                  { day: 'Terça-feira', label: 'TER', title: 'Costas e Ombro', desc: 'Estímulo de dorsal e deltoides para desenho em V.', icon: Dumbbell, color: 'border-cyan-500/20 bg-cyan-500/5 text-cyan-400', exercises: ['Puxada Aberta no Pulley', 'Remada Curvada com Barra', 'Desenvolvimento com Halteres', 'Elevação Lateral'] },
                  { day: 'Quarta-feira', label: 'QUA', title: 'Pernas e Abdominais', desc: 'Trabalho pesado de membros inferiores e core.', icon: Activity, color: 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400', exercises: ['Agachamento Livre', 'Leg Press 45º', 'Cadeira Extensora', 'Abdominal Supra na Polia'] },
                  { day: 'Quinta-feira', label: 'QUI', title: 'Cardio / Descanso Ativo', desc: 'Caminhada/Corrida leve para queima lipídica.', icon: Flame, color: 'border-amber-500/20 bg-amber-500/5 text-amber-400', exercises: ['Corrida Postura', 'Caminhada Rápida'] },
                  { day: 'Sexta-feira', label: 'SEX', title: 'Peito e Tríceps', desc: 'Foco em peitorais e isolamento de braços.', icon: Dumbbell, color: 'border-pink-500/20 bg-pink-500/5 text-pink-400', exercises: ['Supino Reto com Barra', 'Crucifixo Inclinado', 'Tríceps Corda', 'Elevação Lateral'] },
                  { day: 'Sábado', label: 'SÁB', title: 'Costas e Bíceps', desc: 'Estímulo secundário de dorsais e bíceps.', icon: Dumbbell, color: 'border-indigo-500/20 bg-indigo-500/5 text-indigo-400', exercises: ['Puxada Aberta no Pulley', 'Remada Curvada com Barra', 'Rosca Direta com Barra W', 'Rosca Martelo com Halteres'] },
                  { day: 'Domingo', label: 'DOM', title: 'Descanso Total', desc: 'Recuperação muscular, sono e hidratação redobrada.', icon: Sparkles, color: 'border-slate-800 bg-slate-950/40 text-slate-500', exercises: ['Mobilidade Articular', 'Alongamento Completo'] }
                ].map((sched, idx) => {
                  const SchedIcon = sched.icon;
                  return (
                    <div key={idx} className={`border rounded-xl p-3.5 space-y-3.5 flex flex-col justify-between transition-all hover:scale-[1.02] ${sched.color}`}>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-black tracking-wider text-slate-400">{sched.label}</span>
                          <SchedIcon className="w-3.5 h-3.5" />
                        </div>
                        <div className="space-y-1">
                          <h5 className="font-bold text-xs text-white leading-tight">{sched.title}</h5>
                          <p className="text-[10px] text-slate-400 leading-relaxed">{sched.desc}</p>
                        </div>
                      </div>

                      {/* Movements and Tutorial Video Button links */}
                      {sched.exercises && sched.exercises.length > 0 && (
                        <div className="pt-2.5 border-t border-slate-800/50 space-y-1.5">
                          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1">
                            <Video className="w-3 h-3 text-lime-400" /> Movimentos (Vídeo)
                          </span>
                          <div className="space-y-1">
                            {sched.exercises.map((exName, exIdx) => (
                              <button
                                key={exIdx}
                                onClick={() => setSelectedVideoExercise({ name: exName, url: getExerciseVideoUrl(exName) })}
                                className="w-full text-left text-[10px] text-slate-300 hover:text-lime-400 flex items-center gap-1 transition-colors hover:underline cursor-pointer group"
                                title={`Ver vídeo de execução de ${exName}`}
                              >
                                <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-lime-400 transition-colors shrink-0" />
                                <span className="truncate flex-1">{exName}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* TAB 6: SUPPORT DIRECT CHAT (GEMINI POWERED) */}
        {activeTab === 'chat' && (
          <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-850 rounded-2xl h-[550px] flex overflow-hidden animate-fadeIn">
            
            {/* Left sidebar: fast queries */}
            <div className="hidden md:flex flex-col w-64 bg-slate-950 border-r border-slate-850 p-4 justify-between">
              <div className="space-y-4">
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-lime-400 uppercase tracking-widest">Suporte Direto</h4>
                  <p className="text-[11px] text-slate-400">Tire suas dúvidas sobre treinos, cargas ou suplementos com o treinador.</p>
                </div>
                
                <div className="space-y-2 pt-2">
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Dúvidas Rápidas</p>
                  {[
                    'Dicas de shake pré-treino rápido',
                    'Como executar o agachamento perfeito?',
                    'Estou sem ânimo para treinar hoje',
                    'Qual o melhor horário para tomar creatina?'
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => setChatInput(preset)}
                      className="w-full text-left p-2.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-xs text-slate-300 hover:text-white transition-colors border border-slate-850 truncate"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-850">
                <p className="text-[10px] text-lime-400 font-bold uppercase flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> IA Integrada Ativa
                </p>
                <p className="text-[9px] text-slate-400 leading-relaxed">
                  As respostas são personalizadas com base na ciência esportiva atualizada pelo modelo Gemini 3.5.
                </p>
              </div>
            </div>

            {/* Chat Box panel */}
            <div className="flex-1 flex flex-col justify-between bg-slate-900">
              
              {/* Trainer Header info */}
              <div className="bg-slate-950 border-b border-slate-850 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center font-bold text-sm">
                    TM
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
                      Time Maromba
                      <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse"></span>
                    </h4>
                    <p className="text-[10px] text-slate-400 font-semibold">Online • Pronto para dar suporte</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                      setChatMessages([
                        { id: '1', sender: 'trainer', text: 'Histórico de suporte resetado com sucesso! Como posso te ajudar a atingir seus objetivos hoje?', timestamp: 'Agora' }
                      ]);
                    }}
                    className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 hover:text-white px-2.5 py-1 rounded transition-colors"
                  >
                    Limpar Conversa
                  </button>
                </div>
              </div>

              {/* Chat Message feed */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatMessages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div 
                      key={msg.id} 
                      className={`flex gap-2.5 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                    >
                      {!isUser && (
                        <div className="w-7 h-7 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center font-bold text-xs shrink-0 mt-1">
                          LS
                        </div>
                      )}
                      <div className="space-y-1">
                        <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                          isUser 
                            ? 'bg-lime-400 text-slate-950 font-medium rounded-tr-none' 
                            : 'bg-slate-950 text-slate-100 rounded-tl-none border border-slate-850'
                        }`}>
                          {msg.text}
                        </div>
                        <p className={`text-[9px] text-slate-500 font-bold ${isUser ? 'text-right' : 'text-left'}`}>
                          {msg.timestamp}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {isChatTyping && (
                  <div className="flex gap-2.5 max-w-[80%]">
                    <div className="w-7 h-7 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center font-bold text-xs shrink-0 mt-1">
                      LS
                    </div>
                    <div className="bg-slate-950 border border-slate-850 p-3 rounded-2xl rounded-tl-none">
                      <div className="flex space-x-1 items-center h-4 px-1">
                        <span className="w-1.5 h-1.5 bg-lime-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                        <span className="w-1.5 h-1.5 bg-lime-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                        <span className="w-1.5 h-1.5 bg-lime-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef}></div>
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-slate-850 flex items-center gap-2">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Envie sua dúvida ou relate sua evolução diária..."
                  className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-lime-400 transition-colors"
                />
                <button 
                  type="submit"
                  className="bg-lime-400 hover:bg-lime-350 text-slate-950 p-2.5 rounded-xl transition-colors flex items-center justify-center cursor-pointer shadow"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>
          </div>
        )}

      </main>

      {/* Floating Notifications Simulator panel */}
      <section className="bg-slate-900 border-t border-slate-850 px-4 py-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-lime-400">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                Central de Notificações
                <span className="text-[9px] bg-lime-400/10 text-lime-400 px-1.5 py-0.2 rounded font-bold border border-lime-400/20">ATIVO</span>
              </h4>
              <p className="text-[11px] text-slate-400">Lembretes flutuantes simulados para garantir que você mantenha a constância diária nos exercícios.</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                const quotes = [
                  '🏋️‍♂️ Time Maromba: Hora de treinar! Superior A te aguarda hoje às 18:00.',
                  '💧 Lembrete de Hidratação: Já garantiu seus primeiros 2 litros de água hoje?',
                  '🍳 Nutrição Esportiva: Proteína pós-treino é fundamental para síntese proteica. Não sabote seus ganhos!',
                  '⚡ Time Maromba: O cansaço é temporário, o orgulho de bater a meta é eterno. Vai treinar!'
                ];
                const r = quotes[Math.floor(Math.random() * quotes.length)];
                triggerNotification(r);
              }}
              className="bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <BellRing className="w-3.5 h-3.5 text-lime-400" />
              Simular Notificação Diária
            </button>
          </div>
        </div>
      </section>

      {/* Checkout Modal Dialog */}
      {isCheckoutOpen && selectedPlan && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-scaleIn">
            
            {/* Modal header */}
            <div className="bg-slate-950 px-5 py-4 border-b border-slate-850 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-sm uppercase tracking-wide">Checkout do Plano VIP</h4>
                <p className="text-[11px] text-slate-400">Ambiente de simulação de pagamentos recorrentes</p>
              </div>
              <button onClick={() => setIsCheckoutOpen(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handlePay} className="p-5 space-y-4">
              
              {/* Selected Plan Details */}
              <div className="bg-slate-950 border border-slate-850 p-3.5 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">{selectedPlan.name}</p>
                  <p className="text-[10px] text-slate-400">Assinatura mensal recorrente</p>
                </div>
                <p className="text-sm font-black text-lime-400">R$ {selectedPlan.price} <span className="text-[10px] text-slate-400 font-normal">/mês</span></p>
              </div>

              {/* Checkout Method Toggle */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutMethod('card')}
                  className={`py-2 rounded-lg text-xs font-bold border transition-colors ${
                    checkoutMethod === 'card' 
                      ? 'bg-lime-400 text-slate-950 border-lime-400' 
                      : 'bg-slate-950 text-slate-400 border-slate-800'
                  }`}
                >
                  Cartão de Crédito
                </button>
                <button
                  type="button"
                  onClick={() => setCheckoutMethod('pix')}
                  className={`py-2 rounded-lg text-xs font-bold border transition-colors ${
                    checkoutMethod === 'pix' 
                      ? 'bg-lime-400 text-slate-950 border-lime-400' 
                      : 'bg-slate-950 text-slate-400 border-slate-800'
                  }`}
                >
                  Simular via PIX
                </button>
              </div>

              {checkoutMethod === 'card' ? (
                <div className="space-y-3">
                  <div className="space-y-1 text-xs">
                    <label className="text-slate-400 font-semibold">Nome do Titular</label>
                    <input 
                      type="text" 
                      placeholder="Ex: SILVA S COSTA"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 text-slate-100 text-xs focus:outline-none focus:border-lime-400"
                      required
                    />
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="text-slate-400 font-semibold">Número do Cartão (Simulado)</label>
                    <input 
                      type="text" 
                      placeholder="4000 1234 5678 9010"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 text-slate-100 text-xs focus:outline-none focus:border-lime-400"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1 text-xs">
                      <label className="text-slate-400 font-semibold">Validade</label>
                      <input 
                        type="text" 
                        placeholder="MM/AA"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 text-slate-100 text-xs focus:outline-none focus:border-lime-400 text-center"
                        required
                      />
                    </div>
                    <div className="space-y-1 text-xs">
                      <label className="text-slate-400 font-semibold">CVV</label>
                      <input 
                        type="text" 
                        placeholder="123"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 text-slate-100 text-xs focus:outline-none focus:border-lime-400 text-center"
                        required
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5 text-center p-3 bg-slate-950 border border-slate-850 rounded-xl">
                  <div className="w-24 h-24 bg-white p-1 rounded-lg mx-auto flex items-center justify-center">
                    {/* Simulated elegant PIX QR Code representation */}
                    <div className="grid grid-cols-4 gap-1 w-full h-full bg-slate-950 p-1">
                      {[1,0,1,1, 0,1,0,1, 1,0,1,0, 0,1,1,1].map((px, idx) => (
                        <div key={idx} className={`rounded-sm ${px ? 'bg-white' : 'bg-slate-900'}`}></div>
                      ))}
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Clique no botão abaixo para simular a cópia da chave PIX e aprovação do pagamento instantaneamente.
                  </p>
                </div>
              )}

              {/* Secure badge */}
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase py-1">
                <ShieldCheck className="w-3.5 h-3.5 text-lime-400" /> Transação Segura Criptografada SSL
              </div>

              {/* Action Buttons */}
              <button 
                type="submit"
                disabled={isPaying}
                className="w-full bg-lime-400 hover:bg-lime-350 text-slate-950 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isPaying ? (
                  <>
                    <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                    Processando Recorrência...
                  </>
                ) : (
                  'Ativar Assinatura Recorrente'
                )}
              </button>
            </form>

          </div>
        </div>
      )}

      {/* Exercise Video Modal Dialog */}
      {selectedVideoExercise && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-scaleIn">
            
            {/* Modal header */}
            <div className="bg-slate-950 px-5 py-4 border-b border-slate-850 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-lime-400/10 rounded-lg text-lime-400">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm uppercase tracking-wide">Vídeo de Demonstração</h4>
                  <p className="text-[10px] text-slate-400">Instruções de execução correta: <strong className="text-lime-400">{selectedVideoExercise.name}</strong></p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedVideoExercise(null)} 
                className="text-slate-400 hover:text-slate-200 p-1.5 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video content container with responsive aspect ratio (16:9) */}
            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={selectedVideoExercise.url}
                title={`Demonstração de ${selectedVideoExercise.name}`}
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="no-referrer"
              ></iframe>
            </div>

            {/* Modal footer tips */}
            <div className="bg-slate-950 p-4 border-t border-slate-850 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-[11px] text-slate-400 leading-relaxed text-center sm:text-left">
                💡 <strong>Dica do Treinador:</strong> Mantenha o abdômen contraído, controle o tempo na fase de descida e foque na amplitude máxima sem perder a técnica.
              </p>
              <button
                type="button"
                onClick={() => setSelectedVideoExercise(null)}
                className="w-full sm:w-auto bg-slate-900 border border-slate-800 hover:border-slate-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
              >
                Fechar Vídeo
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Floating Support Chat Balloon */}
      <button
        onClick={() => setActiveTab('chat')}
        id="floating-support-chat-balloon"
        className={`fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 bg-lime-400 hover:bg-lime-350 text-slate-950 font-black text-xs uppercase tracking-wider rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border border-lime-300 ${
          activeTab === 'chat' ? 'ring-4 ring-lime-400/25 bg-lime-300 border-lime-400' : 'animate-bounce'
        }`}
        style={{ animationDuration: '3s' }}
        title="Falar com o Treinador"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-950"></span>
        </span>
        <MessageSquare className="w-4 h-4 text-slate-950" />
        <span>Suporte Chat</span>
      </button>

      {/* Footer */}
      <footer className="bg-slate-950 py-6 border-t border-slate-900 text-center text-xs text-slate-500 font-semibold">
        <p>© 2026 Time Maromba Personal Premium • Todos os direitos reservados.</p>
        <p className="text-[10px] text-slate-650 mt-1">Plataforma desenvolvida para alta performance e constância atlética.</p>
      </footer>

    </div>
  );
}
