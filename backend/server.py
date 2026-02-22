from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============================================
# MODELS - Modelos de Datos
# ============================================

# Achievement Model (Palmarés/Trofeos)
class Achievement(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    year: int
    category: str  # "Nacional", "Europeo", "Internacional"
    position: str  # "1º", "2º", "3º", "Podio"
    pilot_name: str
    description: Optional[str] = None
    image_url: Optional[str] = None
    date: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AchievementCreate(BaseModel):
    title: str
    year: int
    category: str
    position: str
    pilot_name: str
    description: Optional[str] = None
    image_url: Optional[str] = None


# Team Member Model (Pilotos y Staff)
class TeamMember(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    role: str  # "Piloto", "Entrenador", "Mecánico", "Director de Equipo"
    bio: str
    photo_url: Optional[str] = None
    achievements_count: int = 0
    specialties: List[str] = []
    social_links: Optional[dict] = None
    order: int = 0

class TeamMemberCreate(BaseModel):
    name: str
    role: str
    bio: str
    photo_url: Optional[str] = None
    achievements_count: int = 0
    specialties: List[str] = []
    social_links: Optional[dict] = None
    order: int = 0


# Service Model (Servicios del equipo)
class Service(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    icon: str  # Nombre del icono para el frontend
    features: List[str] = []
    order: int = 0

class ServiceCreate(BaseModel):
    title: str
    description: str
    icon: str
    features: List[str] = []
    order: int = 0


# Race Model (Próximas Carreras)
class Race(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    event_name: str
    race_date: datetime
    location: str
    circuit: str
    category: str  # "Nacional", "Europeo", "Internacional"
    status: str = "upcoming"  # "upcoming", "live", "completed"
    pilots: List[str] = []
    description: Optional[str] = None
    image_url: Optional[str] = None
    country: str = "España"

class RaceCreate(BaseModel):
    event_name: str
    race_date: datetime
    location: str
    circuit: str
    category: str
    status: str = "upcoming"
    pilots: List[str] = []
    description: Optional[str] = None
    image_url: Optional[str] = None
    country: str = "España"


# Contact Message Model
class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    message: str


# ============================================
# ROUTES - Endpoints de la API
# ============================================

@api_router.get("/")
async def root():
    return {"message": "MQZ Competición API - Bienvenido"}


# ============================================
# ACHIEVEMENTS ENDPOINTS (Palmarés)
# ============================================

@api_router.post("/achievements", response_model=Achievement)
async def create_achievement(input: AchievementCreate):
    achievement_dict = input.model_dump()
    achievement_obj = Achievement(**achievement_dict)
    
    doc = achievement_obj.model_dump()
    doc['date'] = doc['date'].isoformat()
    
    await db.achievements.insert_one(doc)
    return achievement_obj

@api_router.get("/achievements", response_model=List[Achievement])
async def get_achievements():
    achievements = await db.achievements.find({}, {"_id": 0}).to_list(1000)
    
    for achievement in achievements:
        if isinstance(achievement['date'], str):
            achievement['date'] = datetime.fromisoformat(achievement['date'])
    
    # Ordenar por año descendente
    achievements.sort(key=lambda x: x['year'], reverse=True)
    return achievements

@api_router.get("/achievements/{achievement_id}", response_model=Achievement)
async def get_achievement(achievement_id: str):
    achievement = await db.achievements.find_one({"id": achievement_id}, {"_id": 0})
    if not achievement:
        raise HTTPException(status_code=404, detail="Achievement not found")
    
    if isinstance(achievement['date'], str):
        achievement['date'] = datetime.fromisoformat(achievement['date'])
    
    return achievement

@api_router.delete("/achievements/{achievement_id}")
async def delete_achievement(achievement_id: str):
    result = await db.achievements.delete_one({"id": achievement_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Achievement not found")
    return {"message": "Achievement deleted successfully"}


# ============================================
# TEAM MEMBERS ENDPOINTS (Equipo)
# ============================================

@api_router.post("/team", response_model=TeamMember)
async def create_team_member(input: TeamMemberCreate):
    member_dict = input.model_dump()
    member_obj = TeamMember(**member_dict)
    
    doc = member_obj.model_dump()
    await db.team_members.insert_one(doc)
    return member_obj

@api_router.get("/team", response_model=List[TeamMember])
async def get_team_members():
    members = await db.team_members.find({}, {"_id": 0}).to_list(1000)
    # Ordenar por order
    members.sort(key=lambda x: x.get('order', 0))
    return members

@api_router.get("/team/{member_id}", response_model=TeamMember)
async def get_team_member(member_id: str):
    member = await db.team_members.find_one({"id": member_id}, {"_id": 0})
    if not member:
        raise HTTPException(status_code=404, detail="Team member not found")
    return member

@api_router.delete("/team/{member_id}")
async def delete_team_member(member_id: str):
    result = await db.team_members.delete_one({"id": member_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Team member not found")
    return {"message": "Team member deleted successfully"}


# ============================================
# SERVICES ENDPOINTS (Servicios)
# ============================================

@api_router.post("/services", response_model=Service)
async def create_service(input: ServiceCreate):
    service_dict = input.model_dump()
    service_obj = Service(**service_dict)
    
    doc = service_obj.model_dump()
    await db.services.insert_one(doc)
    return service_obj

@api_router.get("/services", response_model=List[Service])
async def get_services():
    services = await db.services.find({}, {"_id": 0}).to_list(1000)
    # Ordenar por order
    services.sort(key=lambda x: x.get('order', 0))
    return services

@api_router.get("/services/{service_id}", response_model=Service)
async def get_service(service_id: str):
    service = await db.services.find_one({"id": service_id}, {"_id": 0})
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    return service

@api_router.delete("/services/{service_id}")
async def delete_service(service_id: str):
    result = await db.services.delete_one({"id": service_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"message": "Service deleted successfully"}


# ============================================
# RACES ENDPOINTS (Próximas Carreras)
# ============================================

@api_router.post("/races", response_model=Race)
async def create_race(input: RaceCreate):
    race_dict = input.model_dump()
    race_obj = Race(**race_dict)
    
    doc = race_obj.model_dump()
    doc['race_date'] = doc['race_date'].isoformat()
    
    await db.races.insert_one(doc)
    return race_obj

@api_router.get("/races", response_model=List[Race])
async def get_races():
    races = await db.races.find({}, {"_id": 0}).to_list(1000)
    
    for race in races:
        if isinstance(race['race_date'], str):
            race['race_date'] = datetime.fromisoformat(race['race_date'])
    
    # Ordenar por fecha
    races.sort(key=lambda x: x['race_date'])
    return races

@api_router.get("/races/upcoming", response_model=List[Race])
async def get_upcoming_races():
    """Obtener solo carreras próximas (upcoming)"""
    races = await db.races.find({"status": "upcoming"}, {"_id": 0}).to_list(1000)
    
    for race in races:
        if isinstance(race['race_date'], str):
            race['race_date'] = datetime.fromisoformat(race['race_date'])
    
    # Ordenar por fecha
    races.sort(key=lambda x: x['race_date'])
    return races

@api_router.get("/races/{race_id}", response_model=Race)
async def get_race(race_id: str):
    race = await db.races.find_one({"id": race_id}, {"_id": 0})
    if not race:
        raise HTTPException(status_code=404, detail="Race not found")
    
    if isinstance(race['race_date'], str):
        race['race_date'] = datetime.fromisoformat(race['race_date'])
    
    return race

@api_router.delete("/races/{race_id}")
async def delete_race(race_id: str):
    result = await db.races.delete_one({"id": race_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Race not found")
    return {"message": "Race deleted successfully"}


# ============================================
# CONTACT ENDPOINTS (Contacto)
# ============================================

@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):
    message_dict = input.model_dump()
    message_obj = ContactMessage(**message_dict)
    
    doc = message_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.contact_messages.insert_one(doc)
    return message_obj

@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    messages = await db.contact_messages.find({}, {"_id": 0}).to_list(1000)
    
    for message in messages:
        if isinstance(message['timestamp'], str):
            message['timestamp'] = datetime.fromisoformat(message['timestamp'])
    
    # Ordenar por fecha descendente
    messages.sort(key=lambda x: x['timestamp'], reverse=True)
    return messages


# ============================================
# SEED DATA ENDPOINT (Poblar datos de ejemplo)
# ============================================

@api_router.post("/seed")
async def seed_database():
    """Poblar la base de datos con datos de ejemplo"""
    
    # Limpiar colecciones existentes
    await db.achievements.delete_many({})
    await db.team_members.delete_many({})
    await db.services.delete_many({})
    await db.races.delete_many({})
    
    # Datos de ejemplo - Achievements
    achievements_data = [
        {
            "id": str(uuid.uuid4()),
            "title": "Campeón Nacional de Karting",
            "year": 2024,
            "category": "Nacional",
            "position": "1º",
            "pilot_name": "Vicente Márquez",
            "description": "Victoria en el Campeonato Nacional de Karting categoría Senior",
            "date": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Podio Campeonato Europeo",
            "year": 2024,
            "category": "Europeo",
            "position": "3º",
            "pilot_name": "Adrián Schimpf",
            "description": "Tercer puesto en el Campeonato Europeo de Karting",
            "date": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Subcampeón Copa de España",
            "year": 2023,
            "category": "Nacional",
            "position": "2º",
            "pilot_name": "Alejandro Schimpf",
            "description": "Segundo puesto en la Copa de España de Karting",
            "date": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Mejor Equipo Nacional",
            "year": 2023,
            "category": "Nacional",
            "position": "1º",
            "pilot_name": "Equipo MQZ",
            "description": "Premio al mejor equipo de la temporada nacional",
            "date": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    # Datos de ejemplo - Team Members (7 miembros reales)
    team_data = [
        {
            "id": str(uuid.uuid4()),
            "name": "Vicente Márquez",
            "role": "Team Principal, Coach y Piloto",
            "bio": "Fundador de MQZ Competición. Team Principal y piloto profesional con más de 15 años de experiencia en competiciones nacionales e internacionales.",
            "achievements_count": 12,
            "specialties": ["Liderazgo", "Estrategia de Carrera", "Coaching"],
            "order": 1
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Adrián Schimpf",
            "role": "Piloto, Mecánico y Coach",
            "bio": "Piloto profesional y entrenador técnico. Especializado en preparación de pilotos jóvenes y optimización de rendimiento.",
            "achievements_count": 8,
            "specialties": ["Técnica de Pilotaje", "Mecánica", "Coaching"],
            "order": 2
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Alejandro Schimpf",
            "role": "Piloto, Mecánico y Coach",
            "bio": "Piloto profesional con amplia experiencia en mecánica de competición. Especialista en setup y optimización de karts.",
            "achievements_count": 6,
            "specialties": ["Setup", "Mecánica", "Coaching"],
            "order": 3
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Vicente Márquez (Senior)",
            "role": "Responsable de Mecánicos y Logística",
            "bio": "Responsable de mecánica y logística del equipo. Más de 20 años de experiencia en competición garantizando el funcionamiento perfecto.",
            "achievements_count": 0,
            "specialties": ["Mecánica", "Logística", "Gestión de Equipo"],
            "order": 4
        },
        {
            "id": str(uuid.uuid4()),
            "name": "María Márquez",
            "role": "Responsable de Admón. y Seguimiento de Pilotos",
            "bio": "Gestiona la administración del equipo y el seguimiento personalizado de cada piloto, asegurando que todo funcione perfectamente.",
            "achievements_count": 0,
            "specialties": ["Administración", "Seguimiento", "Coordinación"],
            "order": 5
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Antonio Prados",
            "role": "Piloto, Mecánico y Coach",
            "bio": "Piloto profesional con experiencia tanto en pista como en mecánica. Aporta conocimiento técnico y coaching de alto nivel.",
            "achievements_count": 5,
            "specialties": ["Pilotaje", "Mecánica", "Coaching"],
            "order": 6
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Álvaro González",
            "role": "Responsable del Departamento de Preparación Física y Nutrición",
            "bio": "Líder del primer departamento de preparación física y nutrición en karting de competición en España. Programas personalizados para máximo rendimiento.",
            "achievements_count": 0,
            "specialties": ["Preparación Física", "Nutrición Deportiva", "Recuperación"],
            "order": 7
        }
    ]
    
    # Datos de ejemplo - Services
    services_data = [
        {
            "id": str(uuid.uuid4()),
            "title": "Entrenamiento de Pilotos",
            "description": "Programa completo de formación para pilotos de todos los niveles, desde iniciación hasta competición profesional.",
            "icon": "GraduationCap",
            "features": [
                "Técnica de pilotaje avanzada",
                "Análisis de telemetría",
                "Simulador de carreras",
                "Estrategia de carrera",
                "Preparación mental"
            ],
            "order": 1
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Preparación Física",
            "description": "Primer departamento de preparación física dedicado exclusivamente al karting de competición.",
            "icon": "Dumbbell",
            "features": [
                "Programas personalizados",
                "Entrenamiento cardiovascular",
                "Fuerza y resistencia",
                "Flexibilidad y agilidad",
                "Recuperación y prevención"
            ],
            "order": 2
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Nutrición Deportiva",
            "description": "Planes nutricionales específicos para optimizar el rendimiento en competición.",
            "icon": "Apple",
            "features": [
                "Planes nutricionales personalizados",
                "Hidratación en carrera",
                "Suplementación deportiva",
                "Control de peso",
                "Recuperación nutricional"
            ],
            "order": 3
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Competición Profesional",
            "description": "Participación en campeonatos nacionales y europeos con equipo completo de profesionales.",
            "icon": "Trophy",
            "features": [
                "Campeonatos nacionales",
                "Campeonatos europeos",
                "Equipo técnico completo",
                "Material de competición",
                "Logística integral"
            ],
            "order": 4
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Setup y Mecánica",
            "description": "Optimización completa del kart para máximo rendimiento en cada circuito.",
            "icon": "Wrench",
            "features": [
                "Setup personalizado",
                "Mantenimiento completo",
                "Telemetría avanzada",
                "Optimización aerodinámica",
                "Soporte en carrera"
            ],
            "order": 5
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Coaching Personalizado",
            "description": "Acompañamiento individual con entrenadores profesionales para desarrollo completo del piloto.",
            "icon": "Users",
            "features": [
                "Sesiones individuales",
                "Análisis de video",
                "Feedback en tiempo real",
                "Desarrollo de carrera",
                "Mentoría profesional"
            ],
            "order": 6
        }
    ]
    
    # Datos de ejemplo - Races (Próximas Carreras)
    from datetime import timedelta
    base_date = datetime.now(timezone.utc)
    
    races_data = [
        {
            "id": str(uuid.uuid4()),
            "event_name": "Campeonato de España - Ronda 1",
            "race_date": (base_date + timedelta(days=15)).isoformat(),
            "location": "Chiva, Valencia",
            "circuit": "Karting Chiva",
            "category": "Nacional",
            "status": "upcoming",
            "pilots": ["Vicente Márquez", "Adrián Schimpf"],
            "description": "Primera ronda del Campeonato de España de Karting 2025",
            "country": "España"
        },
        {
            "id": str(uuid.uuid4()),
            "event_name": "Trofeo de Andalucía",
            "race_date": (base_date + timedelta(days=32)).isoformat(),
            "location": "Campillos, Málaga",
            "circuit": "Circuito de Campillos",
            "category": "Regional",
            "status": "upcoming",
            "pilots": ["Alejandro Schimpf", "Vicente Márquez"],
            "description": "Trofeo Regional de Karting en Andalucía",
            "country": "España"
        },
        {
            "id": str(uuid.uuid4()),
            "event_name": "Campeonato Europeo - Ronda 2",
            "race_date": (base_date + timedelta(days=54)).isoformat(),
            "location": "Lonato, Italia",
            "circuit": "South Garda Karting",
            "category": "Europeo",
            "status": "upcoming",
            "pilots": ["Vicente Márquez", "Adrián Schimpf", "Alejandro Schimpf"],
            "description": "Segunda ronda del Campeonato Europeo de Karting",
            "country": "Italia"
        },
        {
            "id": str(uuid.uuid4()),
            "event_name": "Campeonato de España - Ronda 2",
            "race_date": (base_date + timedelta(days=75)).isoformat(),
            "location": "Zuera, Zaragoza",
            "circuit": "Motorland Karting",
            "category": "Nacional",
            "status": "upcoming",
            "pilots": ["Vicente Márquez", "Adrián Schimpf"],
            "description": "Segunda ronda del Campeonato de España",
            "country": "España"
        },
        {
            "id": str(uuid.uuid4()),
            "event_name": "Copa Mediterráneo",
            "race_date": (base_date + timedelta(days=98)).isoformat(),
            "location": "Barcelona, Cataluña",
            "circuit": "Circuit de Catalunya - Karting",
            "category": "Internacional",
            "status": "upcoming",
            "pilots": ["Vicente Márquez", "Adrián Schimpf", "Alejandro Schimpf"],
            "description": "Competición internacional Copa Mediterráneo",
            "country": "España"
        }
    ]
    
    # Insertar datos
    if achievements_data:
        await db.achievements.insert_many(achievements_data)
    if team_data:
        await db.team_members.insert_many(team_data)
    if services_data:
        await db.services.insert_many(services_data)
    if races_data:
        await db.races.insert_many(races_data)
    
    return {
        "message": "Database seeded successfully",
        "achievements": len(achievements_data),
        "team_members": len(team_data),
        "services": len(services_data),
        "races": len(races_data)
    }


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
