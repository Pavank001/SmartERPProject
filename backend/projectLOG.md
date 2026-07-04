### SmartERP System

## This is my project File Directory

```
C:.
|   .classpath
|   .factorypath
|   .gitattributes
|   .gitignore
|   .project
|   HELP.md
|   mvnw
|   mvnw.cmd
|   pom.xml
|   projectLOG.md
|
+---.mvn
|   \---wrapper
|           maven-wrapper.properties
|
+---.settings
|       org.eclipse.core.resources.prefs
|       org.eclipse.jdt.apt.core.prefs
|       org.eclipse.jdt.core.prefs
|       org.eclipse.m2e.core.prefs
|       org.springframework.ide.eclipse.prefs
|
+---.vscode
|       settings.json
|
+---src
|   +---main
|   |   +---java
|   |   |   \---com
|   |   |       \---smarterp
|   |   |           \---backend
|   |   |               |   SmartErpApplication.java
|   |   |               |
|   |   |               +---controllers
|   |   |               |       AuthController.java
|   |   |               |       CompanyController.java
|   |   |               |       LedgerController.java
|   |   |               |       ReportController.java
|   |   |               |       TransactionController.java
|   |   |               |
|   |   |               +---entities
|   |   |               |       Company.java
|   |   |               |       Ledger.java
|   |   |               |       StockItem.java
|   |   |               |       TaxInvoice.java
|   |   |               |       User.java
|   |   |               |       Voucher.java
|   |   |               |
|   |   |               +---repositories
|   |   |               |       CompanyRepository.java
|   |   |               |       LedgerRepository.java
|   |   |               |       StockItemRepository.java
|   |   |               |       UserRepository.java
|   |   |               |       VoucherRepository.java
|   |   |               |
|   |   |               +---security
|   |   |               |       JwtUtils.java
|   |   |               |       SecurityConfig.java
|   |   |               |
|   |   |               +---services
|   |   |               |       LedgerService.java
|   |   |               |       ReportService.java
|   |   |               |       TransactionService.java
|   |   |               |
|   |   |               \---utilities
|   |   |                       PdfGenerator.java
|   |   |
|   |   \---resources
|   |       |   application.properties
|   |       |
|   |       +---static
|   |       \---templates
|   \---test
|       \---java
|           \---com
|               \---crudAPI
|                   \---example
|                           SmartErpApplicationTests.java
|
\---target
    +---classes
    |   |   application.properties
    |   |
    |   \---com
    |       \---smarterp
    |           \---backend
    |               |   SmartErpApplication.class
    |               |
    |               +---controllers
    |               |       AuthController$LoginRequest.class
    |               |       AuthController.class
    |               |       CompanyController.class
    |               |       LedgerController.class
    |               |       ReportController.class
    |               |       TransactionController.class
    |               |
    |               +---entities
    |               |       Company.class
    |               |       Ledger.class
    |               |       StockItem.class
    |               |       TaxInvoice.class
    |               |       User.class
    |               |       Voucher.class
    |               |
    |               +---repositories
    |               |       CompanyRepository.class
    |               |       LedgerRepository.class
    |               |       StockItemRepository.class
    |               |       UserRepository.class
    |               |       VoucherRepository.class
    |               |
    |               +---security
    |               |       JwtUtils.class
    |               |       SecurityConfig.class
    |               |
    |               +---services
    |               |       LedgerService.class
    |               |       ReportService.class
    |               |       TransactionService.class
    |               |
    |               \---utilities
    |                       PdfGenerator.class
    |
    +---generated-sources
    |   \---annotations
    +---generated-test-sources
    |   \---test-annotations
    \---test-classes
        \---com
            \---crudAPI
                \---example
                        SmartErpApplicationTests.class

```

SmartERP Backend Architecture and Flow Documentation
System Overview
SmartERP is a Spring Boot-based Enterprise Resource Planning system that provides comprehensive business management capabilities. The backend follows a layered architecture pattern with clear separation of concerns.

Core Architecture
1. Authentication & Security
AuthController: Handles user authentication and JWT token management
Login endpoint: POST /api/auth/login
Token generation using JwtUtils
SecurityConfig: Configures security filters and CORS policies
JWT Implementation:
Token generation with 24-hour expiration
Token validation for protected endpoints
2. Company Management
CompanyController: Manages company-related operations
Create: POST /api/companies
Retrieve: GET /api/companies
Company Entity: Stores company information including GST number, financial year, address
CompanyRepository: Custom queries for company-specific operations
3. Ledger System
LedgerController: Handles ledger operations
Create: POST /api/ledgers
Retrieve: GET /api/ledgers
LedgerService: Business logic for ledger operations
Ledger Entity: Manages accounts with opening balances and group classifications
4. Transaction Management
TransactionController: Processes business transactions
Sales: POST /api/transactions/sales
TransactionService: Handles transaction processing logic
Voucher Entity: Represents transactions with amount, date, and type
TaxInvoice Entity: Manages GST calculations and invoice details
5. Reporting System
ReportController: Generates business reports
Revenue: GET /api/reports/revenue/{companyId}
ReportService: Calculates financial metrics
PdfGenerator: Creates PDF reports for transactions
Data Flow Example (Sales Transaction)
Request Initiation

Frontend sends sales request to TransactionController
Request includes voucher details and item information
Processing

TransactionController calls TransactionService
Service validates transaction and processes voucher
Updates stock quantities if applicable
Persistence

Voucher saved to database via VoucherRepository
Related TaxInvoice created if applicable
Stock quantities updated via StockItemRepository
Response

Transaction details returned to frontend
PDF invoice generated via PdfGenerator
Key Features
1. User Management
User authentication with JWT
Role-based access control
Password security
2. Financial Operations
Double-entry bookkeeping
GST calculations
Financial year management
3. Reporting Capabilities
Revenue reports
Balance sheets
Transaction history
4. Data Management
RESTful API endpoints
CRUD operations for all entities
Custom queries for specific business needs
Technology Stack
Backend
Spring Boot 4.1.0
Spring Security
Spring Data JPA
MySQL Database
JWT for authentication
iText for PDF generation
Development Tools
Maven for dependency management
Lombok for code generation
Java 17
API Endpoints Summary
Resource	Method	Endpoint	Description
Auth	POST	/api/auth/login	User authentication
Company	GET	/api/companies	Get companies
Company	POST	/api/companies	Create company
Ledger	GET	/api/ledgers	Get ledgers
Ledger	POST	/api/ledgers	Create ledger
Transaction	POST	/api/transactions/sales	Create sales transaction
Report	GET	/api/reports/revenue/{companyId}	Get revenue 