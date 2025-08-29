class Calculator {
    constructor() {
        this.previousOperandElement = document.querySelector('.previous-operand');
        this.currentOperandElement = document.querySelector('.current-operand');
        this.clear();
        this.setupEventListeners();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
    }

    delete() {
        if (this.currentOperand === '0') return;
        
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }
        
        // Prevent multiple decimal points
        if (number === '.' && this.currentOperand.includes('.')) return;
        
        // Replace initial 0 with number, but keep 0 before decimal
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand += number;
        }
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.shouldResetScreen = true;
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case 'add':
                computation = prev + current;
                break;
            case 'subtract':
                computation = prev - current;
                break;
            case 'multiply':
                computation = prev * current;
                break;
            case 'divide':
                if (current === 0) {
                    alert('Tidak dapat membagi dengan nol');
                    this.clear();
                    return;
                }
                computation = prev / current;
                break;
            case 'percent':
                computation = prev * (current / 100);
                break;
            default:
                return;
        }
        
        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldResetScreen = true;
    }

    getDisplayNumber(number) {
        if (number === '') return '0';
        
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('id', {
                maximumFractionDigits: 0
            });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandElement.textContent = this.getDisplayNumber(this.currentOperand);
        
        if (this.operation != null) {
            let operatorSymbol;
            
            switch (this.operation) {
                case 'add':
                    operatorSymbol = '+';
                    break;
                case 'subtract':
                    operatorSymbol = '-';
                    break;
                case 'multiply':
                    operatorSymbol = '×';
                    break;
                case 'divide':
                    operatorSymbol = '÷';
                    break;
                case 'percent':
                    operatorSymbol = '%';
                    break;
            }
            
            this.previousOperandElement.textContent = 
                `${this.getDisplayNumber(this.previousOperand)} ${operatorSymbol}`;
        } else {
            this.previousOperandElement.textContent = '';
        }
    }

    setupEventListeners() {
        // Number buttons
        document.querySelectorAll('.btn:not(.operation)').forEach(button => {
            if (button.dataset.value !== 'clear' && 
                button.dataset.value !== 'delete' && 
                button.dataset.value !== 'equals') {
                button.addEventListener('click', () => {
                    this.appendNumber(button.dataset.value);
                    this.updateDisplay();
                });
            }
        });

        // Operation buttons
        document.querySelectorAll('.btn.operation').forEach(button => {
            if (button.dataset.value !== 'clear' && 
                button.dataset.value !== 'delete' && 
                button.dataset.value !== 'equals' &&
                button.dataset.value !== 'percent') {
                button.addEventListener('click', () => {
                    this.chooseOperation(button.dataset.value);
                    this.updateDisplay();
                });
            }
        });

        // Equals button
        document.querySelector('[data-value="equals"]').addEventListener('click', () => {
            this.compute();
            this.updateDisplay();
        });

        // Clear button
        document.querySelector('[data-value="clear"]').addEventListener('click', () => {
            this.clear();
            this.updateDisplay();
        });

        // Delete button
        document.querySelector('[data-value="delete"]').addEventListener('click', () => {
            this.delete();
            this.updateDisplay();
        });

        // Percent button
        document.querySelector('[data-value="percent"]').addEventListener('click', () => {
            if (this.currentOperand !== '') {
                this.chooseOperation('percent');
                this.compute();
                this.updateDisplay();
            }
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (/[0-9]/.test(e.key)) {
                this.appendNumber(e.key);
            } else if (e.key === '.') {
                this.appendNumber('.');
            } else if (e.key === '+') {
                this.chooseOperation('add');
            } else if (e.key === '-') {
                this.chooseOperation('subtract');
            } else if (e.key === '*') {
                this.chooseOperation('multiply');
            } else if (e.key === '/') {
                e.preventDefault();
                this.chooseOperation('divide');
            } else if (e.key === 'Enter' || e.key === '=') {
                e.preventDefault();
                this.compute();
            } else if (e.key === 'Backspace') {
                this.delete();
            } else if (e.key === 'Escape') {
                this.clear();
            } else if (e.key === '%') {
                this.chooseOperation('percent');
                this.compute();
            }
            
            this.updateDisplay();
        });
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const calculator = new Calculator();
    calculator.updateDisplay();
});