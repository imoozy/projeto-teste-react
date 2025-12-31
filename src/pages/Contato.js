import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faMapMarkerAlt, faClock, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faInstagram, faTwitter, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import './Contato.css';

function Contato() {
    const [formData, setFormData] = useState({
        nome: "",
        email: "",
        telefone: "",
        assunto: "",
        mensagem: ""
    });
    
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Limpar erro quando o usuário começar a digitar
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ""
            }));
        }
    }

    function validateForm() {
        const newErrors = {};

        if (!formData.nome.trim()) {
            newErrors.nome = "Nome é obrigatório";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email é obrigatório";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email inválido";
        }

        if (!formData.telefone.trim()) {
            newErrors.telefone = "Telefone é obrigatório";
        }

        if (!formData.assunto.trim()) {
            newErrors.assunto = "Assunto é obrigatório";
        }

        if (!formData.mensagem.trim()) {
            newErrors.mensagem = "Mensagem é obrigatória";
        } else if (formData.mensagem.trim().length < 10) {
            newErrors.mensagem = "Mensagem deve ter pelo menos 10 caracteres";
        }

        return newErrors;
    }

    function enviar(e) {
        e.preventDefault();
        
        const validationErrors = validateForm();
        
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        // Simular envio
        setSubmitted(true);
        console.log("Formulário enviado:", formData);

        // Resetar formulário após 3 segundos
        setTimeout(() => {
            setFormData({
                nome: "",
                email: "",
                telefone: "",
                assunto: "",
                mensagem: ""
            });
            setSubmitted(false);
        }, 3000);
    }

    return (
        <div className="contato-container">
            <div className="contato-wrapper">
                <div className="contato-info">
                    <h2 className="contato-info-title">Entre em Contato</h2>
                    <p className="contato-info-text">
                        Estamos aqui para ajudar! Envie sua mensagem e nossa equipe 
                        responderá o mais breve possível.
                    </p>

                    <div className="contato-details">
                        <div className="contato-detail-item">
                            <div className="contato-icon">
                                <FontAwesomeIcon icon={faEnvelope} />
                            </div>
                            <div className="contato-detail-text">
                                <h4>Email</h4>
                                <p>contato@meuprojeto.com</p>
                            </div>
                        </div>

                        <div className="contato-detail-item">
                            <div className="contato-icon">
                                <FontAwesomeIcon icon={faPhone} />
                            </div>
                            <div className="contato-detail-text">
                                <h4>Telefone</h4>
                                <p>(11) 9 9999-9999</p>
                            </div>
                        </div>

                        <div className="contato-detail-item">
                            <div className="contato-icon">
                                <FontAwesomeIcon icon={faMapMarkerAlt} />
                            </div>
                            <div className="contato-detail-text">
                                <h4>Endereço</h4>
                                <p>São Paulo, SP - Brasil</p>
                            </div>
                        </div>

                        <div className="contato-detail-item">
                            <div className="contato-icon">
                                <FontAwesomeIcon icon={faClock} />
                            </div>
                            <div className="contato-detail-text">
                                <h4>Horário</h4>
                                <p>Seg - Sex: 9h às 18h</p>
                            </div>
                        </div>
                    </div>

                    <div className="social-links">
                        <a href="#" className="social-link" aria-label="Facebook">
                            <FontAwesomeIcon icon={faFacebookF} />
                        </a>
                        <a href="#" className="social-link" aria-label="Instagram">
                            <FontAwesomeIcon icon={faInstagram} />
                        </a>
                        <a href="#" className="social-link" aria-label="Twitter">
                            <FontAwesomeIcon icon={faTwitter} />
                        </a>
                        <a href="#" className="social-link" aria-label="LinkedIn">
                            <FontAwesomeIcon icon={faLinkedinIn} />
                        </a>
                    </div>
                </div>

                <div className="contato-form">
                    <h2 className="contato-form-title">Envie sua Mensagem</h2>
                    <p className="contato-form-subtitle">Preencha o formulário abaixo</p>

                    {submitted && (
                        <div className="success-message">
                            Mensagem enviada com sucesso! Entraremos em contato em breve.
                        </div>
                    )}

                    <form onSubmit={enviar}>
                        <div className="form-group">
                            <label className="form-label">Nome Completo *</label>
                            <input 
                                type="text" 
                                name="nome"
                                value={formData.nome} 
                                onChange={handleChange}
                                placeholder="Seu nome completo" 
                                className={`form-input ${errors.nome ? 'error' : ''}`}
                            />
                            {errors.nome && <div className="error-message">{errors.nome}</div>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email *</label>
                            <input 
                                type="email" 
                                name="email"
                                value={formData.email} 
                                onChange={handleChange}
                                placeholder="seu@email.com" 
                                className={`form-input ${errors.email ? 'error' : ''}`}
                            />
                            {errors.email && <div className="error-message">{errors.email}</div>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Telefone *</label>
                            <input 
                                type="tel" 
                                name="telefone"
                                value={formData.telefone} 
                                onChange={handleChange}
                                placeholder="(11) 9 9999-9999" 
                                className={`form-input ${errors.telefone ? 'error' : ''}`}
                            />
                            {errors.telefone && <div className="error-message">{errors.telefone}</div>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Assunto *</label>
                            <input 
                                type="text" 
                                name="assunto"
                                value={formData.assunto} 
                                onChange={handleChange}
                                placeholder="Sobre o que deseja falar?" 
                                className={`form-input ${errors.assunto ? 'error' : ''}`}
                            />
                            {errors.assunto && <div className="error-message">{errors.assunto}</div>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Mensagem *</label>
                            <textarea 
                                name="mensagem"
                                value={formData.mensagem} 
                                onChange={handleChange}
                                placeholder="Escreva sua mensagem aqui..." 
                                className={`form-textarea ${errors.mensagem ? 'error' : ''}`}
                            />
                            {errors.mensagem && <div className="error-message">{errors.mensagem}</div>}
                        </div>

                        <button type="submit" className="submit-button">
                            <FontAwesomeIcon icon={faPaperPlane} /> Enviar Mensagem
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Contato;