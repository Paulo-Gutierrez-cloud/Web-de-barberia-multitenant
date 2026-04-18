import { useState, useEffect } from 'react';
import './GalleryFilters.css';

interface Barber {
    id: string;
    name: string;
}

interface GalleryImage {
    id: string;
    image_url: string;
    description: string;
    gender_category: string;
    barber_id: string | null;
}

interface Props {
    barbers: Barber[];
    images: GalleryImage[];
}

export default function GalleryFilters({ barbers, images }: Props) {
    const [selectedBarber, setSelectedBarber] = useState<string>('all');
    const [selectedGender, setSelectedGender] = useState<string>('todos');
    const [filteredImages, setFilteredImages] = useState<GalleryImage[]>(images);

    useEffect(() => {
        let filtered = images;

        // Filter by barber
        if (selectedBarber !== 'all') {
            filtered = filtered.filter(img => img.barber_id === selectedBarber);
        }

        // Filter by gender
        if (selectedGender !== 'todos') {
            filtered = filtered.filter(img =>
                img.gender_category === selectedGender || img.gender_category === 'todos'
            );
        }

        setFilteredImages(filtered);
    }, [selectedBarber, selectedGender, images]);

    return (
        <div className="gallery-container">
            <div className="gallery-filters">
                <div className="filter-group">
                    <label htmlFor="barber-select">Barbero:</label>
                    <select
                        id="barber-select"
                        value={selectedBarber}
                        onChange={(e) => setSelectedBarber(e.target.value)}
                        className="filter-select"
                    >
                        <option value="all">Todos los barberos</option>
                        {barbers.map(barber => (
                            <option key={barber.id} value={barber.id}>
                                {barber.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label>Género:</label>
                    <div className="gender-buttons">
                        <button
                            className={`gender-btn ${selectedGender === 'todos' ? 'active' : ''}`}
                            onClick={() => setSelectedGender('todos')}
                        >
                            Todos
                        </button>
                        <button
                            className={`gender-btn ${selectedGender === 'hombre' ? 'active' : ''}`}
                            onClick={() => setSelectedGender('hombre')}
                        >
                            Hombres
                        </button>
                        <button
                            className={`gender-btn ${selectedGender === 'mujer' ? 'active' : ''}`}
                            onClick={() => setSelectedGender('mujer')}
                        >
                            Mujeres
                        </button>
                        <button
                            className={`gender-btn ${selectedGender === 'niño' ? 'active' : ''}`}
                            onClick={() => setSelectedGender('niño')}
                        >
                            Niños
                        </button>
                    </div>
                </div>

                <div className="results-count">
                    {filteredImages.length} {filteredImages.length === 1 ? 'imagen' : 'imágenes'}
                </div>
            </div>

            <div className="gallery-grid">
                {filteredImages.length > 0 ? (
                    filteredImages.map((image) => (
                        <div key={image.id} className="gallery-item">
                            <img
                                src={/^(https?:\/\/|\/)/.test(image.image_url) ? image.image_url : ''}
                                alt={image.description || 'Galería'}
                                loading="lazy"
                            />
                            {image.description && (
                                <div className="image-overlay">
                                    <p>{image.description}</p>
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <div className="no-results">
                        <p>No se encontraron imágenes con los filtros seleccionados</p>
                        <button
                            onClick={() => {
                                setSelectedBarber('all');
                                setSelectedGender('todos');
                            }}
                            className="reset-btn"
                        >
                            Limpiar filtros
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
