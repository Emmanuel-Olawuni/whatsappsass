<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Business extends Model
{
    public $table = 'businesses';

    public function owner()
    {
        return $this->belongsTo(User::class, 'owner_id');
    }
    protected $fillable = [
        'owner_id',
        'name',
        'email',
        'phone',
        'logo',
        'timezone',
        'currency',
        'is_active',
    ];
    protected $casts = [
        'is_active' => 'boolean',
    ];
    public function whatsappConnection()
    {
        return $this->hasOne(WhatsAppConnection::class);
    }

    /**
     * To check if whatsapp is connected using the eloquent relationship
     * between whatsapp and business
     * @return bool
     */
    public function isWhatsappConnected(): bool
    {
        return $this->whatsappConnection()
            ->where('is_active', true)
            ->whereNull('disconnected_at')
            ->exists();
    }
}
