/**
 * Validations des formulaires
 */

// Validation Email
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Validation Téléphone
function isValidPhone(phone) {
    const regex = /^[\d+\s\-()]+$/;
    return regex.test(phone) && phone.replace(/\D/g, '').length >= 9;
}

// Validation Nombre
function isValidNumber(num) {
    return !isNaN(num) && num !== '';
}

// Validation Date
function isValidDate(dateString) {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
}

// Validation Longueur minimale
function hasMinLength(str, min) {
    return str && str.trim().length >= min;
}

// Validation Longueur maximale
function hasMaxLength(str, max) {
    return !str || str.trim().length <= max;
}

// Validation: Champ non vide
function isNotEmpty(str) {
    return str && str.trim() !== '';
}

// Validation: Deux champs identiques
function fieldMatch(field1, field2) {
    return field1 === field2;
}

// Validation Note (0-20)
function isValidGrade(grade) {
    const num = parseFloat(grade);
    return !isNaN(num) && num >= 0 && num <= 20;
}

// Validation Pourcentage
function isValidPercentage(percent) {
    const num = parseFloat(percent);
    return !isNaN(num) && num >= 0 && num <= 100;
}

// Validation Classe (ex: 4A, 4B)
function isValidClass(className) {
    const regex = /^[0-9]{1,2}[A-Z]$/;
    return regex.test(className);
}

// Validation Matricule
function isValidMatricule(matricule) {
    return matricule && matricule.trim().length >= 5;
}