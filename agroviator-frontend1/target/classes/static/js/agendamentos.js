// Variáveis globais
let currentDate = new Date();
let selectedDate = null;
let selectedTime = null;
let agendamentosExistentes = JSON.parse(localStorage.getItem('agendamentos')) || [];

// Funções de Abas
function openTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    document.getElementById(tabName).classList.add('active');
    event.currentTarget.classList.add('active');

    // Recarregar dados específicos da aba
    if (tabName === 'minhas-fazendas') {
        carregarFazendas();
    } else if (tabName === 'meus-agendamentos') {
        carregarAgendamentos();
    }
}

// Funções do Modal
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Calendário
function generateCalendar() {
    const calendar = document.getElementById('calendar');
    const currentMonth = document.getElementById('currentMonth');

    // Limpar calendário
    calendar.innerHTML = '';

    // Cabeçalho dos dias da semana
    const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    daysOfWeek.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day-header';
        dayHeader.textContent = day;
        calendar.appendChild(dayHeader);
    });

    // Configurar data
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Atualizar mês atual
    currentMonth.textContent = currentDate.toLocaleDateString('pt-BR', {
        month: 'long',
        year: 'numeric'
    }).replace(/^./, c => c.toUpperCase());

    // Primeiro dia do mês
    const firstDay = new Date(year, month, 1);
    // Último dia do mês
    const lastDay = new Date(year, month + 1, 0);

    // Dias do mês anterior
    const startingDayOfWeek = firstDay.getDay();
    for (let i = 0; i < startingDayOfWeek; i++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day disabled';
        calendar.appendChild(dayElement);
    }

    // Dias do mês atual
    const today = new Date();
    for (let day = 1; day <= lastDay.getDate(); day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';

        const dayDate = new Date(year, month, day);
        const isToday = dayDate.toDateString() === today.toDateString();
        const isSelected = selectedDate && dayDate.toDateString() === selectedDate.toDateString();
        const isPast = dayDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());

        if (isToday) dayElement.classList.add('today');
        if (isSelected) dayElement.classList.add('selected');
        if (isPast) dayElement.classList.add('disabled');

        dayElement.innerHTML = `
            <div class="day-number">${day}</div>
            <div class="day-events"></div>
        `;

        if (!isPast) {
            dayElement.onclick = () => selectDate(dayDate);
        }

        calendar.appendChild(dayElement);
    }
}

function changeMonth(direction) {
    currentDate.setMonth(currentDate.getMonth() + direction);
    generateCalendar();
    generateTimeSlots();
}

function selectDate(date) {
    selectedDate = date;
    generateCalendar();
    generateTimeSlots();
    document.getElementById('selectedDate').value = date.toISOString().split('T')[0];
}

// Horários
function generateTimeSlots() {
    const timeSlots = document.getElementById('timeSlots');
    timeSlots.innerHTML = '';

    if (!selectedDate) {
        timeSlots.innerHTML = '<div class="time-slot disabled" style="grid-column: 1 / -1; text-align: center; padding: 2rem;">📅 Selecione uma data primeiro</div>';
        return;
    }

    const hours = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];

    hours.forEach(hour => {
        const timeSlot = document.createElement('div');
        timeSlot.className = 'time-slot';
        timeSlot.textContent = hour;

        // Verificar se horário está disponível
        const isAvailable = verificarDisponibilidade(selectedDate, hour);
        if (!isAvailable) {
            timeSlot.classList.add('disabled');
            timeSlot.title = 'Horário indisponível';
        } else {
            timeSlot.onclick = () => selectTime(hour);
        }

        if (selectedTime === hour) {
            timeSlot.classList.add('selected');
        }

        timeSlots.appendChild(timeSlot);
    });
}

function selectTime(time) {
    selectedTime = time;
    generateTimeSlots();
    document.getElementById('selectedTime').value = time;
}

function verificarDisponibilidade(date, time) {
    const dateTime = new Date(date.toDateString() + ' ' + time);
    return !agendamentosExistentes.some(ag =>
        ag.data === date.toISOString().split('T')[0] && ag.hora === time
    );
}

// Formulário de Agendamento - CORRIGIDO
document.getElementById('agendamentoForm').addEventListener('submit', function(e) {
    e.preventDefault();

    if (!selectedDate || !selectedTime) {
        showAlert('Por favor, selecione uma data e horário.', 'error');
        return;
    }

    const fazenda = document.getElementById('fazenda').value;
    const tipoServico = document.getElementById('tipoServico').value;
    const areaServico = document.getElementById('areaServico').value;

    if (!fazenda || !tipoServico || !areaServico) {
        showAlert('Por favor, preencha todos os campos.', 'error');
        return;
    }

    // Criar objeto de agendamento
    const novoAgendamento = {
        id: Date.now(),
        data: selectedDate.toISOString().split('T')[0],
        hora: selectedTime,
        fazenda: fazenda,
        servico: tipoServico,
        area: areaServico,
        status: 'agendado',
        dataCriacao: new Date().toISOString()
    };

    // Adicionar aos agendamentos existentes
    agendamentosExistentes.push(novoAgendamento);

    // Salvar no localStorage
    localStorage.setItem('agendamentos', JSON.stringify(agendamentosExistentes));

    // Mostrar mensagem de sucesso
    showAlert('🎉 Agendamento realizado com sucesso! Você pode visualizá-lo na aba "Meus Agendamentos".', 'success');

    // Resetar formulário
    this.reset();
    selectedDate = null;
    selectedTime = null;

    // Atualizar calendário e horários
    generateCalendar();
    generateTimeSlots();

    // Atualizar lista de agendamentos
    setTimeout(() => {
        carregarAgendamentos();
        // Mudar para a aba de agendamentos automaticamente
        document.querySelector('.tab[onclick="openTab(\'meus-agendamentos\')"]').click();
    }, 2000);
});

// Formulário de Adicionar Fazenda
document.getElementById('addFarmForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const tamanho = document.getElementById('tamanho').value;
    const tipoCultura = document.getElementById('tipoCultura').value;
    const endereco = document.getElementById('endereco').value;

    // Simular adição de fazenda (em uma aplicação real, isso seria uma chamada API)
    showAlert(`✅ Propriedade "${nome}" adicionada com sucesso!`, 'success');
    closeModal('addFarmModal');
    this.reset();
    carregarFazendas();

    // Adicionar ao select de fazendas
    const fazendaSelect = document.getElementById('fazenda');
    const newOption = document.createElement('option');
    newOption.value = nome;
    newOption.textContent = nome;
    fazendaSelect.appendChild(newOption);
});

// Funções de Carregamento
function carregarFazendas() {
    // Em uma aplicação real, isso buscaria da API
    // Por enquanto, vamos usar os dados do usuário logado
    const farmsList = document.getElementById('farmsList');

    // Verificar se o usuário tem propriedade cadastrada
    const userFarmName = document.querySelector('.farm-card h3')?.textContent || 'Minha Propriedade';
    const userFarmSize = document.querySelector('.info-item .info-value')?.textContent || '150 hectares';

    farmsList.innerHTML = `
        <div class="farm-card">
            <div class="farm-header">
                <h3>${userFarmName}</h3>
                <span class="farm-badge">Principal</span>
            </div>
            <div class="farm-info">
                <div class="info-item">
                    <span class="info-label">🌍 Tamanho:</span>
                    <span class="info-value">${userFarmSize}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">🌱 Cultura:</span>
                    <span class="info-value">Soja e Milho</span>
                </div>
                <div class="info-item">
                    <span class="info-label">📍 Endereço:</span>
                    <span class="info-value">Estrada Rural, KM 12</span>
                </div>
            </div>
            <div class="farm-actions">
                <button class="btn btn-outline btn-small">✏️ Editar</button>
                <button class="btn btn-outline btn-small">🗑️ Remover</button>
            </div>
        </div>
    `;
}

function carregarAgendamentos() {
    const appointmentsList = document.getElementById('appointmentsList');
    const filterStatus = document.getElementById('filterStatus').value;

    // Filtrar agendamentos por status
    let agendamentosFiltrados = agendamentosExistentes;
    if (filterStatus !== 'all') {
        agendamentosFiltrados = agendamentosExistentes.filter(ag => ag.status === filterStatus);
    }

    if (agendamentosFiltrados.length === 0) {
        appointmentsList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📅</div>
                <h3>Nenhum agendamento encontrado</h3>
                <p>Você ainda não fez nenhum agendamento. Comece agora!</p>
                <button class="btn btn-primary" onclick="openTab('agendar')">
                    🚁 Agendar Serviço
                </button>
            </div>
        `;
        return;
    }

    appointmentsList.innerHTML = agendamentosFiltrados.map(ag => `
        <div class="appointment-card">
            <div class="appointment-header">
                <h3>${getServiceIcon(ag.servico)} ${formatServiceName(ag.servico)}</h3>
                <span class="status-badge status-${ag.status}">${formatStatus(ag.status)}</span>
            </div>
            <div class="appointment-details">
                <div class="detail-item">
                    <span class="detail-label">📅 Data:</span>
                    <span class="detail-value">${formatDate(ag.data)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">⏰ Horário:</span>
                    <span class="detail-value">${ag.hora}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">🏡 Propriedade:</span>
                    <span class="detail-value">${ag.fazenda}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">🌍 Área:</span>
                    <span class="detail-value">${ag.area} hectares</span>
                </div>
            </div>
            <div class="appointment-actions">
                <button class="btn btn-outline btn-small" onclick="cancelarAgendamento(${ag.id})">❌ Cancelar</button>
                <button class="btn btn-outline btn-small" onclick="editarAgendamento(${ag.id})">✏️ Editar</button>
            </div>
        </div>
    `).join('');
}

function filterAppointments() {
    carregarAgendamentos();
}

// Funções Auxiliares
function showAlert(message, type) {
    const alert = document.getElementById('agendamentoAlert');
    alert.textContent = message;
    alert.className = `alert alert-${type}`;
    alert.style.display = 'block';

    // Rolagem suave para o alerta
    alert.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Auto-esconder após 5 segundos
    setTimeout(() => {
        alert.style.display = 'none';
    }, 5000);
}

function getServiceIcon(service) {
    const icons = {
        'pulverizacao_drone': '🚁',
        'monitoramento_drone': '📡',
        'mapeamento_drone': '🗺️',
        'semeadura_drone': '🌱',
        'analise_solo_drone': '🧪',
        'irrigacao_precisa_drone': '💧',
        'controle_pragas_drone': '🐛'
    };
    return icons[service] || '🚁';
}

function formatServiceName(service) {
    const names = {
        'pulverizacao_drone': 'Pulverização com Drone',
        'monitoramento_drone': 'Monitoramento com Drone',
        'mapeamento_drone': 'Mapeamento com Drone',
        'semeadura_drone': 'Semeadura com Drone',
        'analise_solo_drone': 'Análise de Solo com Drone',
        'irrigacao_precisa_drone': 'Irrigação de Precisão',
        'controle_pragas_drone': 'Controle de Pragas com Drone'
    };
    return names[service] || service;
}

function formatStatus(status) {
    const statusMap = {
        'agendado': 'Agendado',
        'confirmado': 'Confirmado',
        'concluido': 'Concluído',
        'cancelado': 'Cancelado'
    };
    return statusMap[status] || status;
}

function formatDate(dateString) {
    return new Date(dateString + 'T00:00:00').toLocaleDateString('pt-BR');
}

function cancelarAgendamento(id) {
    if (confirm('Tem certeza que deseja cancelar este agendamento?')) {
        agendamentosExistentes = agendamentosExistentes.filter(ag => ag.id !== id);
        localStorage.setItem('agendamentos', JSON.stringify(agendamentosExistentes));
        carregarAgendamentos();
        showAlert('Agendamento cancelado com sucesso!', 'success');
    }
}

function editarAgendamento(id) {
    const agendamento = agendamentosExistentes.find(ag => ag.id === id);
    if (agendamento) {
        // Preencher formulário com dados do agendamento
        document.getElementById('fazenda').value = agendamento.fazenda;
        document.getElementById('tipoServico').value = agendamento.servico;
        document.getElementById('areaServico').value = agendamento.area;

        // Selecionar data e hora
        selectedDate = new Date(agendamento.data + 'T00:00:00');
        selectedTime = agendamento.hora;

        // Atualizar UI
        generateCalendar();
        generateTimeSlots();

        // Mudar para aba de agendamento
        openTab('agendar');

        // Remover agendamento antigo
        agendamentosExistentes = agendamentosExistentes.filter(ag => ag.id !== id);
        localStorage.setItem('agendamentos', JSON.stringify(agendamentosExistentes));

        showAlert('Agendamento carregado para edição. Faça as alterações necessárias e confirme.', 'success');
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    generateCalendar();
    generateTimeSlots();
    carregarFazendas();
    carregarAgendamentos();

    // Fechar modal clicando fora
    window.onclick = function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    }

    // Carregar propriedade do usuário no select
    const userFarmName = document.querySelector('.farm-card h3')?.textContent;
    if (userFarmName) {
        const fazendaSelect = document.getElementById('fazenda');
        fazendaSelect.innerHTML = `<option value="${userFarmName}">${userFarmName}</option>`;
    }
});